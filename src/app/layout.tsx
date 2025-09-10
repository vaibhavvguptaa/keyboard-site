import type { Metadata } from "next";
import { Roboto_Flex } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/prismicio";

const robotoFlex = Roboto_Flex({
  variable: "--font-roboto-flex",
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth", "slnt", "opsz"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Nimbus Keyboards",
    default: "Nimbus Keyboards - Custom Mechanical Keyboards",
  },
  description: "Experience the future of mechanical keyboards with Nimbus. Customize your perfect keyboard with our interactive 3D configurator and premium keycaps.",
  keywords: ["mechanical keyboard", "custom keyboard", "3D configurator", "keycaps", "switches", "gaming keyboard", "typing keyboard"],
  authors: [{ name: "Nimbus Keyboards" }],
  creator: "Nimbus Keyboards",
  publisher: "Nimbus Keyboards",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nimbus-keyboards.example.com", // Replace with actual URL
    title: "Nimbus Keyboards - Custom Mechanical Keyboards",
    description: "Experience the future of mechanical keyboards with Nimbus. Customize your perfect keyboard with our interactive 3D configurator and premium keycaps.",
    siteName: "Nimbus Keyboards",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nimbus Keyboards - Custom Mechanical Keyboards",
    description: "Experience the future of mechanical keyboards with Nimbus. Customize your perfect keyboard with our interactive 3D configurator and premium keycaps.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${robotoFlex.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
      <PrismicPreview repositoryName={repositoryName} />
    </html>
  );
}