"use client";
import React from "react";
import people from "@/features/home/components/testimonial/data/people.json";

/**
 * `Testimonial` Component
 *
 * Renders a responsive grid of user testimonials with name, role, and feedback message.
 * The data is sourced from a static `people.json` file and displayed in individual styled cards.
 *
 *  Responsive layout using Tailwind CSS grid system.
 *  Supports light/dark themes through utility classes.
 *  Designed to be lightweight and static (no carousel or slider logic required).
 *
 * @component
 * @example
 * ```tsx
 * <Testimonial />
 * ```
 *
 * @returns A section displaying testimonial cards in a grid layout.
 */
const Testimonial = () => {
  return (
    <section className="bg-background flex justify-center items-center py-16 px-4">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-12">
          <h3 className="text-primary text-lg">Testimonials</h3>
          <h1 className="font-semibold text-3xl md:text-4xl">
            What People Say About Us
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {people.map((item, index) => (
            <div
              key={index}
              className="p-6 bg-white border rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
            >
              <p className="text-gray-600 italic mb-4 leading-relaxed">
                {item.message}
              </p>
              <h4 className="text-sm font-semibold text-gray-900">
                {item.name}
              </h4>
              {item.role && (
                <p className="text-xs text-gray-500">{item.role}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
