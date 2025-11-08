import React from "react";
import Image from "next/image";
const AboutIntro = () => {
  return (
    <div className="AboutIntro-section relative w-full h-[22em] mb-12 flex items-center justify-center">
      <Image
        className="absolute top-0 left-0 w-full max-h-[25em] object-cover  opacity-80"
        src="/assets/photo4.webp"
        width={700}
        height={300}
        alt="contact us img"
      />
      <h1 className="relative z-10 text-5xl font-bold text-white">About Us</h1>
    </div>
  );
};

export default AboutIntro;
