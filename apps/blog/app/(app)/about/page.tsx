import {
  AnimatedArrowUpRight,
  Button,
  Container,
  GitHubIcon,
  LinkedInIcon,
  Section,
} from "@oddones/ui";
import Image from "next/image";
import Link from "next/link";

import { Hero } from "../../components";

export default function AboutPage() {
  return (
    <main>
      <Hero
        title="Odd Ones Studio"
        description="Lorem ipsum dolor sit amet consectetur adipiscing elit. Incididunt distinctio eum dolore omnis deserunt fuga est tempore in."
        actions={
          <div className="flex gap-4">
            <Link
              href="https://github.com/oddonesstudio"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Odd Ones Studio on GitHub"
            >
              <GitHubIcon />
            </Link>
            <Link
              href="https://www.linkedin.com/in/sophwillis/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon />
            </Link>
          </div>
        }
      />
      <Section className="pt-0">
        <Container>
          <div className="mx-auto flex max-w-prose flex-col items-center gap-10 lg:gap-12 text-center">
            <div className="relative aspect-3/4 w-full max-w-sm overflow-hidden">
              <Image
                src="/images/og_image.jpg"
                alt=""
                fill
                sizes="(min-width: 640px) 384px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-6">
              <h2 className="heading-lg">Hi, I'm Sophie.</h2>
              <div className="body-md flex flex-col gap-6 text-muted-foreground">
                <p>
                  Lorem ipsum dolor sit amet consectetur adipiscing elit. Eligendi dolorem id sed
                  officia excepturi id fugiat omnis et repellendus consequatur eos. Dolore quo et
                  anim sit sunt omnis aute.
                </p>
                <p>
                  Lorem culpa excepturi tempore at soluta dolore. Qui eiusmod ipsum laborum culpa
                  voluptatum. Eiusmod in et ipsum temporibus id autem quod ut dolores nam fugiat
                  minus.
                </p>
                <p>
                  Incididunt deleniti veniam cumque facilis voluptate ut culpa quas. Nobis et qui
                  deleniti non esse similique. Dignissimos reprehenderit do iusto laboris deleniti
                  facere accusamus in est. Qui id voluptatum dolorum eligendi et et dolores in est
                  fugiat. Aliqua quas voluptas non quos minus cillum cumque adipiscing ea velit sint
                  praesentium.
                </p>
                <p>
                  Excepturi dolor magna eos in culpa at quod consequatur sunt. Pariatur et qui
                  repellendus molestias qui amet qui autem. Aut consequat illum laboris cum qui ad.
                  Facere qui in quo nihil harum. Sunt et fugiat rerum omnis aliquip magna eum ex non
                  non consequat.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <Button kind="internal" href="/" trailingIcon={AnimatedArrowUpRight}>
                Explore the blog
              </Button>
              <Button
                variant="secondary"
                kind="external"
                href="https://www.linkedin.com/in/sophwillis/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                leadingIcon={LinkedInIcon}
              >
                Connect on LinkedIn
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
