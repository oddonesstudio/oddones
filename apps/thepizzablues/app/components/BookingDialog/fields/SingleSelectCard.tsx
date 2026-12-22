"use client";

import { Label, RadioGroupItem } from "@oddones/ui";
import { type ComponentProps, useId } from "react";

import { Icon } from "../../icons";

type SingleSelectCardBaseProps = {
  name: string;
  label: string;
  description: string;
  iconName: "corporate" | "other" | "party" | "popup" | "wedding";
  className?: string;
};

export type SingleSelectCardProps = SingleSelectCardBaseProps &
  Omit<ComponentProps<typeof RadioGroupItem>, "value">;

export const SingleSelectCard = ({
  name,
  label,
  description,
  iconName,
  className,
  ...radioProps
}: SingleSelectCardProps) => {
  const id = useId();

  return (
    <div className="border-input has-data-[state=checked]:border-foreground/50 relative flex w-full flex-col items-center gap-3 rounded-md border p-10 shadow-xs outline-none">
      <RadioGroupItem
        {...radioProps}
        value={name}
        id={id}
        className="absolute right-4 top-4 z-10 size-5"
        aria-label={`${label}. ${description}`}
        aria-describedby={`${id}-description`}
      />
      <div className="grid grow justify-items-center gap-4">
        <Icon name={iconName} size={48} />
        <div className="flex flex-col gap-2 text-balance">
          <Label
            htmlFor={id}
            className="justify-center after:absolute after:inset-0 cursor-pointer"
          >
            <span className="body-md capitalize">{label}</span>
          </Label>
          <span id={`${id}-description`} className="body-sm max-w-45 text-center">
            {description}
          </span>
        </div>
      </div>
    </div>
  );
};
