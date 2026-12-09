import { AnimatedArrowUpRight, Container, Section } from "@oddones/ui";
import Image from "next/image";
import Link from "next/link";

import type { Story } from "@/types";

type UpNextProps = {
  story?: Story;
};

export function UpNext({ story }: UpNextProps) {
  const href = story ? `/stories/${story.slug}` : "/#explore";
  const title = story?.title ?? "Explore all stories";
  const label = story ? "Up next" : "Keep exploring";

  return (
    <Section className="py-0!">
      <Link
        href={href}
        className="group/button relative block overflow-hidden border-t py-section focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground"
      >
        {story && (
          <>
            <Image
              src={story.image.src}
              alt=""
              fill
              sizes="100vw"
              className="object-cover motion-safe:transition-zoom motion-safe:group-hover/button:scale-105"
            />
            <div className="absolute inset-0 bg-black/60" />
          </>
        )}

        <Container
          className={`relative flex items-center justify-between gap-6 ${
            story ? "text-white" : ""
          }`}
        >
          <div className="flex flex-col gap-3">
            <span className="body-sm uppercase">{label}</span>
            <h2 className="heading-xl">{title}</h2>
          </div>

          <AnimatedArrowUpRight size={32} className="lg:[&>svg]:size-12" />
        </Container>
      </Link>
    </Section>
  );
}
