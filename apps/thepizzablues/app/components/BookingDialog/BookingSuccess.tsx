"use client";

import { Button, Confetti } from "@oddones/ui";
import { Check, Copy, ExternalLinkIcon } from "lucide-react";
import { useState } from "react";

import { CTAButton } from "@/app/components";
import { Icon } from "@/app/icons";

type BookingSuccessProps = {
  enquiryId: string;
  sheetUrl: string;
};

export const BookingSuccess = ({ enquiryId, sheetUrl }: BookingSuccessProps) => {
  const [hasCopiedEnquiryId, setHasCopiedEnquiryId] = useState(false);

  const copyEnquiryId = async () => {
    try {
      await navigator.clipboard.writeText(enquiryId);
      setHasCopiedEnquiryId(true);
    } catch {
      setHasCopiedEnquiryId(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 items-center text-balance" role="status">
      <Confetti
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        options={{
          particleCount: 100,
          spread: 70,
          origin: { x: 0.5, y: 0.55 },
        }}
      />
      <div className="flex flex-col gap-4 items-center">
        <Icon name="party" size={56} />
        <h2 className="heading-xl text-center">Enquiry Submitted!</h2>
        <p className="body-md text-center max-w-xl">
          Your enquiry has been added to a Google Sheet. Look for the identifier below in the{" "}
          <b>Enquiry ID</b> column.
        </p>
      </div>
      <div className="flex flex-col gap-4">
        <Button variant="secondary" type="button" onClick={copyEnquiryId}>
          {enquiryId}
          {hasCopiedEnquiryId ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          <span className="sr-only" aria-live="polite">
            {hasCopiedEnquiryId ? "Copied to clipboard" : "Copy enquiry ID"}
          </span>
        </Button>
        <span aria-live="polite" className="sr-only">
          {hasCopiedEnquiryId ? "Enquiry ID copied to clipboard." : ""}
        </span>
        <CTAButton
          label="View in Google Sheets"
          kind="external"
          href={sheetUrl}
          trailingIcon={ExternalLinkIcon}
        />
      </div>
    </div>
  );
};
