import { Container, Section } from "@oddones/ui";
import type { ReactNode } from "react";

type HeroProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
};

export function Hero({ title, description, actions }: HeroProps) {
  return (
    <Section>
      <Container className="flex flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <h1 className="display text-balance">{title}</h1>

          {description && (
            <p className="body-lg max-w-xl text-muted-foreground text-pretty">{description}</p>
          )}
        </div>

        {actions && <div className="flex flex-wrap justify-center gap-4">{actions}</div>}
      </Container>
    </Section>
  );
}
