"use client";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

/**
 * WhoWeAre component displays company introduction with animated content
 *
 * @component
 * @description
 * A responsive section component that presents company information in a two-column layout.
 * Features animated content using Framer Motion for enhanced user experience.
 *
 * Layout structure:
 * - Left column: Animated text content with company description
 * - Right column: Animated image with lazy loading
 *
 * Animation details:
 * - Text content: Slides from left with 0.3s duration, 0.4s delay
 * - Image: Slides from right with 0.6s duration, 0.5s delay
 * - Both use fade-in effect and trigger on scroll
 *
 * @returns  A section containing company information and image
 */
const WhoWeAre = () => {
  return (
    <section className="whoWeAre-section  pt-20  py-12">
      <div className=" mx-20 px-4 h-3/4 grid grid-cols-1 md:grid-cols-2 gap-8 ">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.5, once: true }}
          transition={{ duration: 0.3, ease: "easeInOut", delay: 0.4 }}
          className="  left flex flex-col justify-center space-y-4"
        >
          <div className="border-2 border-primary max-w-20"></div>
          <h1 className="text-4xl font-serif font-semibold">Who We Are</h1>
          <p className="text-lg ">
            Your trusted multi-category e-commerce destination for electronics,
            fashion, and footwear. We connect you with quality products from
            trusted brands, carefully selected to fit your lifestyle. Committed
            to reliability, accessibility, and seamless shopping.{" "}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.6, once: true }}
          transition={{ duration: 0.6, ease: "easeInOut", delay: 0.5 }}
          className="right flex flex-col justify-center  "
        >
          <Image
            loading="lazy"
            src={"/assets/photo7.webp"}
            alt="who we are image"
            width={600}
            height={600}
            className="  object-cover  shadow-lg"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default WhoWeAre;
