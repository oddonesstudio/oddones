"use client";

import { AnimatedArrowUpRight } from "@oddones/ui";

import { CTAButton, type CTAButtonProps } from "@/app/components";

import { openBookingEnquiry } from "@/lib/booking/events";

type BookingCTAButtonProps = Pick<CTAButtonProps, "label" | "variant" | "size" | "className">;

export function BookingCTAButton(props: BookingCTAButtonProps) {
  return (
    <CTAButton
      {...props}
      aria-haspopup="dialog"
      onClick={openBookingEnquiry}
      trailingIcon={AnimatedArrowUpRight}
    />
  );
}
