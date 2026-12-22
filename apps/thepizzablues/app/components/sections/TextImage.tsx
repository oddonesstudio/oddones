"use client";

import { Container, Section } from "@oddones/ui";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { type ReactNode, useRef } from "react";
import { tv } from "tailwind-variants";

const styles = tv({
  slots: {
    base: "relative grid items-center lg:grid-cols-2 max-lg:flex max-lg:flex-col lg:items-center gap-8 lg:gap-20 text-pb-blue",
    content: "flex flex-col gap-8",
    buttons: "flex max-lg:flex-col gap-4",
    imageWrap:
      "relative w-full aspect-square overflow-hidden rounded-4xl will-change-transform [--image-rotation:0deg]",
    imageInner: "absolute inset-0 will-change-transform",
    text: "flex flex-col gap-4 px-2 text-balance",
    sticker:
      "max-lg:hidden absolute pointer-events-none object-contain z-10 will-change-transform w-fit h-fit",
  },
  variants: {
    imageAlignment: {
      left: {
        content: "order-2",
        imageWrap: "order-1 lg:[--image-rotation:-2deg]",
        sticker: "left-10",
      },
      right: {
        content: "order-1",
        imageWrap: "lg:order-2 lg:[--image-rotation:2deg]",
        sticker: "right-10",
      },
    },
  },
});

const textContainerVariants = {
  rest: {},
  entered: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const textItemVariants = {
  rest: { y: 24 },
  entered: {
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut" as const,
    },
  },
};

interface TextImageProps {
  id?: string;
  description?: string;
  imageAlignment?: "left" | "right";
  imageAlt?: string;
  imageSrc: string;
  title: string;
  eyebrow?: string;
  actions?: ReactNode;
}

const rotationVariants = {
  rest: { rotate: 0 },
  entered: {
    rotate: "var(--image-rotation)",
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export const TextImage = ({
  id,
  eyebrow,
  title,
  description,
  imageAlignment = "left",
  imageAlt,
  imageSrc,
  actions,
}: TextImageProps) => {
  const {
    base,
    content,
    imageWrap,
    imageInner,
    text: textStyles,
    buttons,
  } = styles({ imageAlignment });

  const parallaxDistance = 24;

  const imageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-parallaxDistance, parallaxDistance]);

  const smoothY = useSpring(parallaxY, {
    stiffness: 120,
    damping: 20,
    mass: 0.2,
  });

  return (
    <Section id={id}>
      <Container>
        <motion.div
          className={base()}
          initial="rest"
          whileInView="entered"
          viewport={{ amount: 0.3 }}
        >
          <motion.div className={content()} variants={textContainerVariants}>
            <div className="flex flex-col gap-6">
              <div className={textStyles()}>
                {eyebrow && (
                  <motion.div variants={textItemVariants}>
                    <p className="body-md text-muted-foreground uppercase">{eyebrow}</p>
                  </motion.div>
                )}
                <motion.div variants={textItemVariants}>
                  <h2 className="heading-xl text-balance">{title}</h2>
                </motion.div>
                {description && (
                  <motion.div variants={textItemVariants}>
                    <p className="body-lg text-muted-foreground text-pretty">{description}</p>
                  </motion.div>
                )}
              </div>
              {actions && (
                <motion.div className={buttons()} variants={textItemVariants}>
                  {actions}
                </motion.div>
              )}
            </div>
          </motion.div>
          <motion.div ref={imageRef} className={imageWrap()} variants={rotationVariants}>
            <motion.div
              className={imageInner()}
              style={{
                height: `calc(100% + ${parallaxDistance * 2}px)`,
                top: -parallaxDistance,
                y: smoothY,
              }}
            >
              <Image
                alt={imageAlt ?? ""}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                src={imageSrc}
                className="pointer-events-none select-none object-cover"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  );
};
