import { Check } from "lucide-react";
import { cn } from "tailwind-variants";

type StepIndicatorStatus = "inactive" | "active" | "complete";

type StepIndicatorProps = {
  step: number;
  status: StepIndicatorStatus;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
};

function StepIndicator({ step, status, label, onClick, disabled = false }: StepIndicatorProps) {
  const isComplete = status === "complete";
  const isClickable = !!onClick && !disabled;

  const className = cn(
    "text-form-indicator flex size-8 shrink-0 items-center justify-center rounded-full md:size-12",
    status === "inactive"
      ? "border border-foreground/50 text-foreground/50"
      : "bg-foreground text-background",
    isClickable &&
      "cursor-pointer motion-safe:transition-transform motion-safe:hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2",
  );

  const ariaLabel = `${label}, step ${step}${isComplete ? ", complete" : ""}`;
  const content = isComplete ? <Check aria-hidden="true" /> : step;

  if (onClick) {
    return (
      <button
        type="button"
        aria-label={`Go to ${ariaLabel}`}
        className={className}
        disabled={disabled}
        onClick={onClick}
      >
        {content}
      </button>
    );
  }

  return (
    <span className={className}>
      <span aria-hidden="true">{content}</span>
      <span className="sr-only">{ariaLabel}</span>
    </span>
  );
}

export interface BookingStepperProps {
  steps: { label: string }[];
  currentStep: number;
  onStepClick?: (stepIndex: number) => void;
  isStepDisabled?: (stepIndex: number) => boolean;
  className?: string;
}

export function BookingStepper({
  steps,
  currentStep,
  onStepClick,
  isStepDisabled,
  className,
}: BookingStepperProps) {
  return (
    <nav aria-label="Form progress" className={cn("w-full", className)}>
      <ol className="flex w-full items-start justify-center gap-10 md:gap-0">
        {steps.map((step, index) => {
          const status =
            index < currentStep ? "complete" : index === currentStep ? "active" : "inactive";

          return (
            <li
              key={step.label}
              aria-current={status === "active" ? "step" : undefined}
              className="relative flex flex-none justify-center md:flex-1"
            >
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-[calc(100%+0.625rem)] top-4 h-px w-5 bg-foreground/15 md:left-[calc(50%+2rem)] md:right-[calc(-50%+2rem)] md:top-6 md:w-auto"
                />
              )}

              <div className="relative z-10 flex flex-col items-center gap-4 text-center">
                <StepIndicator
                  step={index + 1}
                  label={step.label}
                  status={status}
                  disabled={isStepDisabled?.(index)}
                  onClick={onStepClick ? () => onStepClick(index) : undefined}
                />

                <span
                  aria-hidden="true"
                  className={cn(
                    "hidden text-form-step-label md:block",
                    status === "active" ? "text-foreground" : "text-foreground/50",
                  )}
                >
                  {step.label}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
