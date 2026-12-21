import { Info } from "lucide-react";

type BookingCalloutProps = {
  title: string;
  description: string;
};

export const BookingCallout = ({ title, description }: BookingCalloutProps) => {
  return (
    <div className="bg-accent p-4 rounded-lg flex items-start gap-3">
      <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <div className="space-y-1">
        <p className="body-sm font-medium">{title}</p>
        <p className="body-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
};
