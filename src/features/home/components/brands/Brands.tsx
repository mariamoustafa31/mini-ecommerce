"use client";
import React from "react";
import { CarouselSize } from "@/features/home";

const brandImages = [
  { image: "/assets/logoipsum-325.webp" },
  { image: "/assets/logoipsum-341.webp" },
  { image: "/assets/logoipsum-345.webp" },
  { image: "/assets/logoipsum-333.webp" },
];

const Brands = () => {
  return (
    <section className="brands-section flex justify-center items-center px-4 sm:px-6 md:px-10 lg:px-20 py-10">
      <div className="w-full max-w-6xl">
        <div className="text-center md:text-left mb-6">
          <h3 className="text-primary text-xl sm:text-2xl font-bold">
            Top Brands
          </h3>
        </div>
        <div className="px-2 sm:px-6 md:px-10 lg:px-14 py-4">
          <CarouselSize items={brandImages} />
        </div>
      </div>
    </section>
  );
};

export default Brands;
