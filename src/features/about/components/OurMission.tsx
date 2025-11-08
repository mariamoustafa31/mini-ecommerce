"use client";

/**
 * @fileoverview OurMission component that displays the company's mission statement with animated content.
 * @module OurMission
 *
 * @description
 * A React component that renders a two-column section with an animated image and mission statement.
 * Uses Framer Motion for scroll-triggered animations and Next.js Image for optimized image loading.
 *
 * Features:
 * - Responsive grid layout (1 column on mobile, 2 columns on md+)
 * - Lazy-loaded optimized image using Next.js Image component
 * - Scroll-triggered animations with custom timing and easing
 * - Visual elements including decorative border and typography
 *
 * Animation details:
 * - Left side (image): Slides in from left (-50px) with fade, 0.3s duration, 0.4s delay
 * - Right side (text): Slides in from right (50px) with fade, 0.6s duration, 0.5s delay
 * - Both animations trigger when scrolled into view (50-60% visibility)
 * - Animations play once and maintain final state
 *
 * @example
 * ```tsx
 * // In your page or parent component:
 * import OurMission from "@/features/about/components/OurMission";
 *
 * export default function AboutPage() {
 *   return (
 *     <div>
 *       <OurMission />
 *     </div>
 *   );
 * }
 * ```
 *
 * @requires next/image - For optimized image loading
 * @requires framer-motion - For scroll-triggered animations
 */

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

const OurMission = () => {
  return (
    <section className="ourmission-section  pt-20  py-12">
      <div className=" mx-20 px-4 h-3/4 grid grid-cols-1 md:grid-cols-2 gap-8 ">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.5, once: true }}
          transition={{ duration: 0.3, ease: "easeInOut", delay: 0.4 }}
          className="right flex flex-col justify-center  "
        >
          <Image
            loading="lazy"
            src={"/assets/photo6.webp"}
            alt="who we are image"
            width={600}
            height={600}
            className="  object-cover  shadow-lg"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.6, once: true }}
          transition={{ duration: 0.6, ease: "easeInOut", delay: 0.5 }}
          className="  left flex flex-col justify-center space-y-4"
        >
          <div className="border-2 border-primary max-w-20"></div>
          <h1 className="text-4xl font-serif font-semibold">Our Mission</h1>
          <p className="text-lg ">
            We create timeless, high-quality fashion that blends comfort with
            confidence. Our goal is to empower all ages and body types with
            versatile, inclusive clothing made for real life—crafted with care,
            designed with purpose.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default OurMission;
