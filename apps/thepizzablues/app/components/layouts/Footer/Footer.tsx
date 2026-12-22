import type { NavigationLink } from "@oddones/ui";
import { ExternalLink } from "lucide-react";
import { cn } from "tailwind-variants";
import { BookingCTAButton, CTAButton } from "../../actions";
import { Divider } from "../../sections";
import { FooterLogoTicker } from "./FooterLogoTicker";

type FooterProps = {
  navItems?: NavigationLink[];
};

export const Footer = ({ navItems = [] }: FooterProps) => (
  <footer className="dark bg-background text-foreground flex flex-col mt-section">
    <Divider className="-mb-px" />
    <div className="relative">
      <div className="bg-background relative z-10 p-10 lg:pb-20 flex flex-col justify-between max-md:items-center gap-10">
        {navItems.length > 0 && (
          <nav className="text-foreground">
            <ul
              className={cn(
                "grid w-full justify-around gap-4 text-center lg:grid-cols-[repeat(auto-fit,minmax(10rem,max-content))]",
                navItems.length % 2 === 0 ? "grid-cols-2" : "grid-cols-1",
              )}
            >
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="uppercase body-lg font-light transition-colors hover:text-muted-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="flex flex-col gap-3 lg:flex-row lg:gap-10 w-full *:w-full lg:*:flex-1">
          <BookingCTAButton size="lg" label="Booking Demo" />
          <CTAButton
            size="lg"
            label="Case study"
            variant="secondary"
            kind="external"
            trailingIcon={ExternalLink}
            href="https://oddones.com"
          />
        </div>
        <p className="body-sm text-muted-foreground self-start">
          &copy; {new Date().getFullYear()} Odd Ones Studio. All rights reserved.
        </p>
      </div>
      <FooterLogoTicker />
    </div>
  </footer>
);
