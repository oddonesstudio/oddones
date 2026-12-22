import { Label } from "@oddones/ui";
import type { ReactNode } from "react";
import { cn } from "tailwind-variants";

export interface FieldHintProps {
  children: ReactNode;
  id?: string;
  tone?: "info" | "error";
  className?: string;
}

export interface FieldWrapperProps {
  children: ReactNode;
  className?: string;
  hints?: FieldHintProps[];
  htmlFor?: string;
  label?: string;
  labelClassName?: string;
  required?: boolean;
}

export function FieldWrapper({
  children,
  className,
  hints = [],
  htmlFor,
  label,
  labelClassName,
  required = false,
}: FieldWrapperProps) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {label && (
        <Label className={cn("text-form-label! text-pb-blue", labelClassName)} htmlFor={htmlFor}>
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </Label>
      )}

      {children}

      {hints.length > 0 && (
        <div className="flex flex-col gap-1">
          {hints.map(({ children, id, tone = "info", className }, index) => (
            <p
              key={id ?? index}
              id={id}
              className={cn(
                "body-sm",
                tone === "error" ? "text-destructive" : "text-muted-foreground",
                className,
              )}
            >
              {children}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
