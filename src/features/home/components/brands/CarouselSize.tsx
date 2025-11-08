import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui";
import Image from "next/image";
import { CardsProps } from "@/types/cardsProps";

type CarouselSizeProps = {
  items: CardsProps[];
};

export default function CarouselSize({ items }: CarouselSizeProps) {
  const repeatedItems = Array(4).fill(items).flat();

  return (
    <Carousel opts={{ align: "start" }} className="w-full">
      <CarouselContent className="flex gap-4">
        {repeatedItems.map((item, index) => (
          <CarouselItem
            key={index}
            className="md:basis-1/2 lg:basis-1/4 px-2 flex justify-center"
          >
            <Image
              src={item.image || ""}
              alt={"brand img"}
              width={150}
              height={100}
              className="object-contain"
            />
          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
