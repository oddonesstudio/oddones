"use client";

import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@oddones/ui";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "tailwind-variants";

export type MediaCarouselItem = {
  id: string;
  imageSrc: string;
  imageAlt: string;
  caption?: {
    title: string;
    badge?: string;
    description?: string;
  };
};

type MediaCarouselProps = {
  items: MediaCarouselItem[];
};

export const MediaCarousel = ({ items }: MediaCarouselProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(1);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap() + 1);
    };

    onSelect();
    api.on("select", onSelect);

    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  const activeItem = items[current - 1] ?? items[0];
  const activeIndex = current - 1;

  return (
    <Carousel
      className="w-full [&>div]:overflow-visible select-none"
      opts={{ align: "center", loop: true }}
      setApi={setApi}
    >
      <CarouselContent className="ml-0 items-end">
        {items.map((item, index) => {
          const distanceFromActive = Math.abs(index - activeIndex);
          const isVisible = distanceFromActive <= 1 || distanceFromActive === items.length - 1;

          return (
            <CarouselItem
              aria-hidden={!isVisible}
              className={cn("relative aspect-square pl-0 basis-[75%] lg:basis-[55%]", {
                invisible: !isVisible,
              })}
              key={item.id}
            >
              <Image
                alt={item.imageAlt}
                fill
                sizes="(min-width: 1328px) 660px, (min-width: 1024px) 55vw, 75vw"
                className={cn(
                  "rounded-4xl size-full origin-bottom object-cover transition-transform duration-500 ease-out",
                  {
                    "scale-[0.8] lg:scale-[0.7]": index !== activeIndex,
                  },
                )}
                src={item.imageSrc}
                loading="eager"
              />
            </CarouselItem>
          );
        })}
      </CarouselContent>
      {activeItem.caption && (
        <div className="mx-auto mt-10 flex max-w-sm flex-col items-center gap-4 text-balance">
          <div className="flex items-center gap-2">
            <p className="heading-lg text-center">{activeItem.caption.title}</p>
            {activeItem.caption.badge && (
              <span className="text-muted-foreground rounded-full border flex items-center justify-center body-sm p-px px-2">
                {activeItem.caption.badge}
              </span>
            )}
          </div>
          {activeItem.caption.description && (
            <p className="text-muted-foreground body-md line-clamp-2 text-center h-[3em] max-md:max-w-xs">
              {activeItem.caption.description}
            </p>
          )}
        </div>
      )}
      <div className="flex justify-center gap-3 mt-10">
        <CarouselPrevious className="static top-auto left-auto translate-y-0 size-12 border-foreground! [&>svg]:size-5!" />
        <CarouselNext className="static top-auto right-auto translate-y-0 size-12 border-foreground! [&>svg]:size-5!" />
      </div>
    </Carousel>
  );
};
