"use client";

import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  Container,
  Section,
} from "@oddones/ui";

import { cn } from "cn";
import Image from "next/image";
import { useEffect, useState } from "react";

import { menuItems } from "@/fixtures/menu";

type MenuCarouselProps = {
  id?: string;
};

export const MenuCarousel = ({ id }: MenuCarouselProps) => {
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

  const activeItem = menuItems[current - 1] ?? menuItems[0];
  const activeIndex = current - 1;

  return (
    <Section id={id} className="overflow-x-hidden">
      <Container>
        <Carousel
          className="w-full [&>div]:overflow-visible"
          opts={{ align: "center", loop: true }}
          setApi={setApi}
        >
          <CarouselContent className="ml-0 items-end">
            {menuItems.map((item, index) => {
              const distanceFromActive = Math.abs(index - activeIndex);
              const isVisible =
                distanceFromActive <= 1 || distanceFromActive === menuItems.length - 1;

              return (
                <CarouselItem
                  aria-hidden={!isVisible}
                  className={cn("relative aspect-square pl-0 basis-[75%] lg:basis-[55%]", {
                    invisible: !isVisible,
                  })}
                  key={item.title}
                >
                  <Image
                    alt={item.title}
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
          {activeItem && (
            <div className="mx-auto mt-10 flex max-w-sm flex-col items-center gap-4 text-balance">
              <h3 className="heading-lg text-center">{activeItem.title}</h3>
              {activeItem.description && (
                <p className="text-muted-foreground body-md line-clamp-2 text-center h-[2.6em] max-md:max-w-xs">
                  {activeItem.description}
                </p>
              )}
            </div>
          )}
          <div className="flex justify-center gap-3 mt-10">
            <CarouselPrevious className="static top-auto left-auto translate-y-0 size-12 border-foreground! [&>svg]:size-5!" />
            <CarouselNext className="static top-auto right-auto translate-y-0 size-12 border-foreground! [&>svg]:size-5!" />
          </div>
        </Carousel>
      </Container>
    </Section>
  );
};
