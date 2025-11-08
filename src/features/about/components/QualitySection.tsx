import React from "react";

/**
 * QualitySection component that displays the company's quality assurance information
 *
 * @component
 * @description
 * Renders a section containing quality assurance messaging with responsive typography.
 * The component includes:
 * - A header indicating "Quality Assurance"
 * - A featured quote about product quality and lifestyle
 * - Detailed description of quality control processes
 *
 * Features responsive text sizing and padding for different screen sizes:
 * - Mobile: Smaller text and padding
 * - Desktop: Larger text widths and increased padding
 *
 * @returns  A section element containing quality assurance information
 */
const QualitySection = () => {
  return (
    <section className="quality-Section py-20 px-4 md:px-14 max-h-[30rm]  gap-8">
      <p className="text-sm   tracking-widest text-black dark:text-white uppercase mb-4">
        Quality Assurance
      </p>

      <h2 className="text-md md:text-3xl font-serif italic leading-snug text-black dark:text-white mb-8 max-w-xl md:max-w-6xl">
        Every purchase from electronics and clothing to footwear reflects your
        lifestyle. We deliver only products that meet the highest standards of
        performance, style, and reliability.
      </h2>

      <p className="text-gray-600 text-xs max-w-md  md:text-md md:max-w-5xl leading-relaxed">
        Our dedication begins at the source. We partner with trusted brands and
        suppliers, handpicking items based on strict quality benchmarks for
        durability, functionality, and design. Whether it’s electronics tested
        for performance, shoes built for comfort, or clothing made to last,
        every product undergoes thorough inspection before reaching you. Shop
        with confidence across all categories, knowing every product is verified
        for excellence. Your trust is our priority.
      </p>
    </section>
  );
};

export default QualitySection;
