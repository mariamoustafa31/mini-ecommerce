"use client";

import { Button } from "@/components/ui";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

/**
 * Hero Section Component
 *
 * @description
 * Renders the landing page hero section with a fullscreen background video,
 * animated heading and subtitle, and a call-to-action button that navigates
 * the user to the `/shop` page.
 *
 *
 * @example
 * ```tsx
 * <Hero />
 * ```
 */

const Hero = () => {
  const router = useRouter();

  return (
    <section className=" hero-section relative min-h-screen flex items-center justify-center overflow-hidden">
      {/*  Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="/assets/video2.mp4"
        autoPlay
        loop
        muted
        playsInline
      ></video>

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative container mx-4 px-2 mt-28 z-10">
        {/* Left: text card */}
        <div className="p-4">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              ease: "easeInOut",
              type: "spring",
              stiffness: 100,
              damping: 10,
            }}
            className="text-white font-serif text-7xl min-w-2xl mb-4"
          >
            Raining Offers For
            <br />
            Hot Summer!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              ease: "easeInOut",
              type: "spring",
              stiffness: 100,
              damping: 10,
            }}
            className="text-lg text-gray-200"
          >
            Flash Deals: Limited Time, Massive Savings!
          </motion.p>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              ease: "easeInOut",
              type: "spring",
              stiffness: 100,
              damping: 10,
            }}
          >
            <Button
              onClick={() => router.push("/shop/products")}
              className="mt-6 cursor-pointer px-4 py-6 rounded-none text-xl"
            >
              Shop Now
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
