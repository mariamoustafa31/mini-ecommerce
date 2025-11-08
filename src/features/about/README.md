# About Page Component (Next.js + Tailwind + shadcn/ui)

This module provides an **About Page layout** composed of multiple reusable sections.

---

## Included Sections

| Component         | Description |
|------------------|------------|
| `AboutIntro`      | Hero/intro section with title and background image |
| `WhoWeAre`        | Describes brand/company identity |
| `OurMission`      | Mission statement section |
| `QualitySection`  | Highlights service quality and values |
| `Services`        | Reused service cards section from Home page |

---


---

## Usage

```tsx
import React from "react";
import {
  AboutIntro,
  QualitySection,
  WhoWeAre,
  OurMission,
} from "@/features/about";
import { Services } from "@/features/home";

const About = () => {
  return (
    <section className="about-section min-h-screen">
      <AboutIntro />
      <WhoWeAre />
      <OurMission />
      <QualitySection />
      <Services />
    </section>
  );
};

export default About;


