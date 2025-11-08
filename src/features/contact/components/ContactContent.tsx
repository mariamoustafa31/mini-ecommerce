"use client";
import { Button, Input, Label } from "@/components/ui";
import { Mail, MapPinned, PhoneForwarded } from "lucide-react";
import React from "react";

/**
 * @component ContactContent
 * @description
 * A contact section that displays company contact information on the left side 
 * and a styled contact form on the right side. 
 *
 * 
 * @features
 * - Displays phone number, address, and email with icons.
 * - Includes a form with fields: Name, Email, Subject, and Message.
 * - Styled with Tailwind CSS and blurred glassmorphism effect.
 * - Uses UI components from shadcn/ui (Button, Input, Label).
 *
 * @returns  - A responsive contact section layout with form.
 *
 * @example
 * ```tsx
 * <ContactContent />
 * ```
 */


const ContactContent = () => {
  return (
    <section className="Content-section container mt-6 py-12 mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Left Side */}
      <div className="flex flex-col justify-center">
        <h1 className="text-primary text-3xl font-bold mb-6">
          Connect With Us
        </h1>

        <div className="space-y-4 text-muted-foreground">
          <p className="flex items-center gap-4 hover:text-primary ">
            <PhoneForwarded className="text-primary" /> +0123456789
          </p>
          <p className="flex items-center gap-4 hover:text-primary ">
            <MapPinned className="text-primary" /> 203 Fake St. Mountain View,
            San Francisco
          </p>
          <p className="flex items-center gap-4 hover:text-primary ">
            <Mail className="text-primary" /> info@yourdomain.com
          </p>
        </div>
      </div>

      {/* Right Side (Form) */}
      <form className="backdrop-blur-md bg-white/10 p-8 rounded-2xl shadow-lg space-y-6 border border-white/20">
        {/* Name */}
        <div className="space-y-2">
          <Label className="text-foreground text-sm font-medium">Name</Label>
          <Input
            type="text"
            placeholder="Enter your name"
            className="bg-background/30 text-foreground border-border focus:ring-primary/50"
          />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label className="text-foreground text-sm font-medium">Email</Label>
          <Input
            type="email"
            placeholder="Enter your email"
            className="bg-background/30 text-foreground border-border focus:ring-primary/50"
          />
        </div>

        {/* Subject */}
        <div className="space-y-2">
          <Label className="text-foreground text-sm font-medium">Subject</Label>
          <Input
            type="text"
            placeholder="Enter subject"
            className="bg-background/30 text-foreground border-border focus:ring-primary/50"
          />
        </div>

        {/* Message */}
        <div className="space-y-2 ">
          <Label className="text-foreground text-sm font-medium">
            Your Message
          </Label>
          <textarea
            placeholder="Write your message..."
            rows={5}
            className="bg-background/30 text-foreground border-border w-full p-3 rounded-lg focus:ring-primary/50"
          ></textarea>
        </div>

        <Button
          type="submit"
          className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:bg-primary/80 transition"
        >
          Submit Now
        </Button>
      </form>
    </section>
  );
};

export default ContactContent;
