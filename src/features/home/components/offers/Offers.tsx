import { Input, Button } from "@/components/ui";
import React from "react";

const Offers = () => {
  return (
    <section className="offer-section py-10 px-5 md:px-10  bg-cover bg-center bg-[url('/assets/photo1.webp')] rounded-lg flex flex-col items-start gap-8">
      <div className="text-left space-y-2">
        <h1 className="text-4xl font-bold text-white">
          subscribe for a 20% discount
        </h1>
        <p className="text-gray-300">
          Plus exclusive access to product drops, style tips, and insider deals.
        </p>
      </div>

      <div className="flex gap-4 flex-col md:flex-row w-full max-w-md">
        <Input
          type="email"
          placeholder="Enter your email"
          className="bg-white text-black placeholder-gray-500 border-2 border-gray-300 focus:ring-2 focus:ring-primary"
        />
        <Button className="btn  text-white ">Subscribe</Button>
      </div>
    </section>
  );
};

export default Offers;
