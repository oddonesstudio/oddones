import { cn } from "tailwind-variants";
import { BookingStepper } from "./BookingStepper";

export interface BookingHeaderProps {
  label?: string;
  title: string;
  steps: { label: string }[];
  currentStep: number;
  onStepClick?: (stepIndex: number) => void;
  isStepDisabled?: (stepIndex: number) => boolean;
  className?: string;
}

export function BookingHeader({
  label,
  title,
  steps,
  currentStep,
  onStepClick,
  isStepDisabled,
  className,
}: BookingHeaderProps) {
  const currentStepDetails = steps[currentStep];

  return (
    <div className={cn("flex w-full flex-col items-center gap-5 md:gap-8", className)}>
      <div className="flex w-full flex-col gap-1 text-center text-balance uppercase md:text-left">
        {label && <p className="text-muted-foreground">{label}</p>}
        <h2 className="heading-xl wrap-break-word">{title}</h2>
      </div>

      <BookingStepper
        className="w-full"
        currentStep={currentStep}
        onStepClick={onStepClick}
        isStepDisabled={isStepDisabled}
        steps={steps}
      />

      {currentStepDetails && (
        <div className="flex flex-col items-center gap-2 text-center md:hidden">
          <p className="text-muted-foreground">
            Step {currentStep + 1} of {steps.length}
          </p>
          <p>{currentStepDetails.label}</p>
        </div>
      )}
    </div>
  );
}
