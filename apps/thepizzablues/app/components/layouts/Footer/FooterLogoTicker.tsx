import Image from "next/image";
import { cn } from "tailwind-variants";

const logos = Array.from({ length: 4 }, (_, index) => index);

type FooterLogoTickerProps = {
  className?: string;
};

export function FooterLogoTicker({ className }: FooterLogoTickerProps) {
  return (
    <div className={cn("sticky bottom-0 flex w-screen overflow-hidden bg-background", className)}>
      <div className="flex w-max flex-none items-center will-change-transform motion-safe:animate-footer-logo-ticker">
        {[0, 1].map((sequenceIndex) => (
          <div
            key={sequenceIndex}
            aria-hidden={sequenceIndex === 1 || undefined}
            className="flex flex-none items-center gap-6 pr-6 md:gap-20 md:pr-20"
          >
            {logos.map((item) => (
              <Image
                key={item}
                src="/images/footer-logo.svg"
                width={1654}
                height={211}
                alt={sequenceIndex === 0 && item === 0 ? "The Pizza Blues" : ""}
                className="h-(--footer-logo-height) w-auto max-w-none flex-none"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
