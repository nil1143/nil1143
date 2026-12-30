"use client";

import * as React from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

interface ImageCarouselProps {
  images: string[];
  projectName: string;
}

export function ImageCarousel({ images, projectName }: ImageCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;

    const onSelect = () => setCurrent(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);

    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <div>
      <Carousel setApi={setApi} aria-label={`${projectName} screenshots`}>
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={image}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg border bg-muted">
                <Image
                  src={image}
                  alt={`${projectName} screenshot ${index + 1}`}
                  fill
                  className="object-contain"
                  quality={90}
                  priority={index === 0}
                  sizes="(max-width: 1152px) 100vw, 1104px"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-3 hidden bg-background dark:bg-background md:flex" />
        <CarouselNext className="right-3 hidden bg-background dark:bg-background md:flex" />
      </Carousel>

      <div className="mt-3 flex items-center justify-center">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => api?.scrollTo(index)}
            className="flex h-8 min-w-6 items-center justify-center px-1"
            aria-label={`Go to screenshot ${index + 1}`}
            aria-current={current === index ? "true" : undefined}
          >
            <span
              className={cn(
                "h-2 rounded-full transition-all",
                current === index ? "w-6 bg-primary" : "w-2 bg-muted-foreground/50"
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
