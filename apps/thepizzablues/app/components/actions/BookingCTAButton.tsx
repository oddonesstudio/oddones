"use client";

import { AnimatedArrowUpRight } from "@oddones/ui";

import { openBookingEnquiry } from "@/lib/booking/events";

import { CTAButton, type CTAButtonProps } from "./CTAButton";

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
