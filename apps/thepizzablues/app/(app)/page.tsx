import { Hero } from "@oddones/ui";
import { ExternalLink } from "lucide-react";

import { BookingCTAButton, CTAButton } from "@/app/components";
import { Divider, MenuCarousel, TextImage } from "@/app/sections";

export default async function HomePage() {
  return (
    <main>
      <Hero
        id="about"
        eyebrow={"Landing page & Booking Demo"}
        heading={"The Pizza Blues"}
        supportingText={
          "A content-driven landing page with booking enquiry form to sheet integration built for a real business."
        }
        actions={
          <>
            <BookingCTAButton label="Booking demo" />
            <CTAButton
              label="Case study"
              variant="secondary"
              kind="external"
              trailingIcon={ExternalLink}
              href="https://oddones.com"
            />
          </>
        }
      />
      <MenuCarousel id="menu" />
      <TextImage
        id="content-management"
        label="Content management"
        title={"Fresh ingredients, fresh content"}
        imageSrc={"/images/og_image.jpg"}
        imageAlt={""}
        text={
          "A custom built-in Studio lets you to quickly update the menu, swap out images and rearrange sections to keep things looking their best, without needing to touch the code."
        }
        actions={
          <CTAButton
            label="Learn more"
            variant="secondary"
            kind="external"
            trailingIcon={ExternalLink}
            href="https://google.com"
          />
        }
      />
      <Divider />
      <TextImage
        id="booking-enquiries"
        label="Booking enquiries"
        title={"Less admin, more pizza"}
        imageSrc={"/images/og_image.jpg"}
        imageAlt={""}
        imageAlignment="right"
        text={
          "A form and a spreadsheet are all you need to make managing new business enquiries simpler. No complicated software, just a straightforward way to collect and keep track of incoming enquiries."
        }
        actions={
          <>
            <BookingCTAButton label="Try the demo" />
            <CTAButton
              label="View Google Sheet"
              variant="secondary"
              kind="external"
              trailingIcon={ExternalLink}
              href="/"
            />
          </>
        }
      />
    </main>
  );
}
