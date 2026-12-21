import type { NavigationLink } from "@oddones/ui";

import { ExternalLink } from "lucide-react";

import { BookingCTAButton, CTAButton } from "@/app/components";

import { Divider } from "../../sections/Divider";
import { FooterLogoTicker } from "./FooterLogoTicker";

type FooterProps = {
  navItems?: NavigationLink[];
};

export const Footer = ({ navItems = [] }: FooterProps) => (
  <footer className="dark bg-background text-foreground flex flex-col">
    <Divider className="-mb-px" />
    <div className="relative">
      <div className="bg-background relative z-10 p-10 lg:pb-20 flex flex-col justify-between max-md:items-center gap-10">
        {navItems.length > 0 && (
          <nav className="text-foreground">
            <ul className="grid w-full justify-around grid-cols-2 gap-4 lg:grid-cols-[repeat(auto-fit,minmax(10rem,max-content))] text-center">
              {navItems.map((item) => (
                <li key={item.label}>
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
