import React from "react";
import {
  Hero,
  Offers,
  Services,
  Brands,
  BestProducts,
  Testimonial,
} from "@/features/home";

const HomeRoutes = () => {
  return (
    <div className="min-h-screen bg-center bg-cover md:bg-fixed ">
      <Hero />
      <Brands />
      <BestProducts />
      <Offers />
      <Testimonial />
      <Services />
    </div>
  );
};

export default HomeRoutes;
