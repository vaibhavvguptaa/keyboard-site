import { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { Bounded } from "./Bounded";
import { LuTwitter, LuInstagram, LuFacebook, LuYoutube } from "react-icons/lu";

export function Footer() {
  return (
    <Bounded as="footer" className="bg-black text-gray-400">
      <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
        <div className="flex flex-col items-center md:items-start">
          <Link href="/" className="shrink-0">
            <Logo className="h-8 w-auto" />
            <span className="sr-only">Nimbus home</span>
          </Link>
          <p className="mt-4 text-center text-sm md:text-left">
            © {new Date().getFullYear()} Nimbus Keyboards. All rights reserved.
          </p>
          
          {/* Social Media Links */}
          <div className="flex gap-4 mt-6">
            <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-white transition-colors">
              <LuTwitter className="h-5 w-5" />
            </a>
            <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-white transition-colors">
              <LuInstagram className="h-5 w-5" />
            </a>
            <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-white transition-colors">
              <LuFacebook className="h-5 w-5" />
            </a>
            <a href="#" aria-label="YouTube" className="text-gray-400 hover:text-white transition-colors">
              <LuYoutube className="h-5 w-5" />
            </a>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row gap-12">
          <nav className="flex flex-col gap-4">
            <h3 className="font-bold-slanted text-lg text-white mb-2">Products</h3>
            <FooterLink href="/products">Vapor75</FooterLink>
            <FooterLink href="/products">Accessories</FooterLink>
            <FooterLink href="/products">Keycaps</FooterLink>
            <FooterLink href="/products">Switches</FooterLink>
          </nav>
          
          <nav className="flex flex-col gap-4">
            <h3 className="font-bold-slanted text-lg text-white mb-2">Company</h3>
            <FooterLink href="/about">About</FooterLink>
            <FooterLink href="/support">Support</FooterLink>
            <FooterLink href="/contact">Contact</FooterLink>
            <FooterLink href="/careers">Careers</FooterLink>
          </nav>
          
          <nav className="flex flex-col gap-4">
            <h3 className="font-bold-slanted text-lg text-white mb-2">Legal</h3>
            <FooterLink href="/privacy">Privacy Policy</FooterLink>
            <FooterLink href="/terms">Terms of Service</FooterLink>
            <FooterLink href="/warranty">Warranty</FooterLink>
          </nav>
        </div>
      </div>
    </Bounded>
  );
}

type FooterLinkProps = {
  href: string;
  children: ReactNode;
};

function FooterLink({ href, children }: FooterLinkProps) {
  return (
    <Link
      href={href}
      className="text-sm transition-colors hover:text-white focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
    >
      {children}
    </Link>
  );
}