import React from "react";
import { ContactIntro, ContactContent } from "@/features/contact";

const Contact = () => {
  return (
    <section className="relative contact-section min-h-screen bg-center bg-cover md:bg-fixed">
      <ContactIntro />
      <ContactContent />
    </section>
  );
};

export default Contact;
