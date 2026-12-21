import type { ReactNode } from "react";

import { Container, Section } from "#layouts";

type HeroProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
};

export function Hero({ id, eyebrow, title, description, actions, className }: HeroProps) {
  return (
    <Section id={id} className={className}>
      <Container className="flex flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-4">
          {eyebrow && <span className="body-md text-muted-foreground uppercase">{eyebrow}</span>}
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
