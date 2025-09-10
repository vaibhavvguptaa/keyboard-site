import { createClient } from "@/prismicio";
import { asText, asImageSrc } from "@prismicio/client";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { validateRequiredEnvVar } from "@/lib/validate-env";

// Validate environment variables at module initialization
const STRIPE_SECRET_KEY = validateRequiredEnvVar(
  "STRIPE_SECRET_KEY",
  process.env.STRIPE_SECRET_KEY
);

const stripe = new Stripe(STRIPE_SECRET_KEY, {
  apiVersion: "2025-07-30.basil",
});

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ uid: string }> },
) {
  try {
    const { uid } = await params;

    if (!uid) {
      return NextResponse.json(
        { error: "Missing Product UID" },
        { status: 400 },
      );
    }

    const prismicClient = createClient();
    const product = await prismicClient.getByUID("product", uid);

    const name = product.data.name as string;
    const price = product.data.price as number;
    const imageField = product.data.image;
    const image = imageField?.url ? imageField.url : asImageSrc(imageField) ?? "";
    const description = asText(product.data.description);

    // Prepare product data for Stripe with optimized image handling
    const productData: Stripe.Checkout.SessionCreateParams.LineItem.PriceData.ProductData = {
      name,
      ...(description ? { description } : {}),
      ...(image ? { images: [image] } : {}),
    };

    const sessionParams: Stripe.Checkout.SessionCreateParams = {
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: productData,
            unit_amount: price,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${request.headers.get("origin")}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.headers.get("origin")}/`,
    };

    const session = await stripe.checkout.sessions.create(sessionParams);

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe session creation error", error);
    return NextResponse.json(
      { error: "Failed to create Stripe Session" },
      { status: 500 },
    );
  }
}