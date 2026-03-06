import Link from "next/link";
import Image from "next/image";
import { LOGO_PATH, LOGO_ALT } from "@/constants/config";

const footerLinks = [
  { label: "Store Locator", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Blog", href: "#" },
  { label: "About Us", href: "#" },
  { label: "FAQs", href: "#" },
  { label: "Collaboration", href: "#" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-background">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <Image
                src={LOGO_PATH}
                alt={LOGO_ALT}
                width={180}
                height={62}
                className="h-12 w-auto object-contain"
                unoptimized
              />
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">
              Quality products, easy checkout, free shipping.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Quick links
            </h4>
            <ul className="mt-4 space-y-2">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Contact us
            </h4>
            <p className="mt-4 text-sm text-muted-foreground">
              Need help? Get in touch and we&apos;ll be happy to guide you.
            </p>
            <a
              href="mailto:support@nyfio.com"
              className="mt-2 inline-block text-sm font-medium text-foreground underline-offset-4 hover:no-underline"
            >
              support@nyfio.com
            </a>
            <p className="mt-2 text-sm text-muted-foreground">Chat with us</p>
          </div>

          {/* App CTA */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Experience NYFIO
            </h4>
            <p className="mt-4 text-sm text-muted-foreground">
              Easy checkout &amp; free shipping. Shop on the go.
            </p>
            <Link
              href="/products"
              className="mt-3 inline-block bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Shop now
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-center text-sm text-muted-foreground md:text-left">
            © {new Date().getFullYear()} NYFIO Underwear Co. All rights reserved.
          </p>
          <p className="text-center text-sm text-muted-foreground">
            This site uses cookies to improve your experience.{" "}
            <Link href="#" className="underline underline-offset-4">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
