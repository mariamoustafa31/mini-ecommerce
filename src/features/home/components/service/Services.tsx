"use client";

import Cards from "@/shared/Cards";
import { motion } from "framer-motion";
import { LockKeyhole, ShieldCheck, Tags, TruckElectric } from "lucide-react";

/**
 * Animation variants for service section reveal.
 * Used with Framer Motion to smoothly fade and slide elements into view.
 */
const serviceVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.2 },
  },
};

/**
 * `Services` Component
 *
 * Displays a responsive grid of service cards (Quick Delivery, Best Quality, Best Offers, Secure Payments).
 * Each card includes an icon and a short description and is animated upon entering the viewport using Framer Motion.
 *
 * ✅ Responsive layout using Tailwind utility classes.
 * ✅ Clean card components imported from a shared UI module.
 * ✅ Smooth scroll-based reveal animation using Framer Motion.
 *
 * @component
 * @example
 * ```tsx
 * <Services />
 * ```
 *
 * @returns  A section containing animated service cards.
 */
const Services = () => {
  return (
    <section className="services-section py-16 bg-white dark:bg-background">
      <motion.div
        variants={serviceVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mx-10 text-center  gap-4">
          <Cards
            variant="service"
            title="Quick Delivery"
            description="Nationwide delivery within 3 business days"
            icon={<TruckElectric />}
          />
          <Cards
            variant="service"
            title="Best Quality"
            description="Premium Materials & Craftsmanship"
            icon={<ShieldCheck />}
          />
          <Cards
            variant="service"
            title="Best Offers"
            description="Top Discounts & Savings"
            icon={<Tags />}
          />
          <Cards
            variant="service"
            title="Secure Payments"
            description="Safe & Trusted Transactions"
            icon={<LockKeyhole />}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Services;
