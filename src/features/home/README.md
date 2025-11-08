
## overview
The Home Page of the E-commerce Platform is a fully responsive landing page built to showcase top deals, featured brands, and best-selling products. It provides an engaging first impression using animations, carousel components, and clean UI sections to guide users through exploring products seamlessly.

## 🧩 Sections Overview

### 🏁 Hero Section (`Hero.tsx`)

Fullscreen video background with a black overlay for readability.

Animated headline, subtitle, and CTA button using framer-motion.

Shop Now button uses useRouter to navigate users to /shop.

###  Brands Carousel  (`Brands.tsx`)
Displays brand logos using a responsive CarouselSize component.

Receives brand images dynamically from brandImages array.

Built for trust and brand association on first scroll.

### Best Products (`BestProducts.tsx`)
Fetches top products using the useProducts custom hook.

Displays only the first six products using Cards with products variant.

Includes CTA button "Explore All Products" that navigates to /products.

### Offers Section (`Offers.tsx`)
- Animated stats for vehicles, sales, reviews, and happy clients.
- Uses `framer-motion` with `useMotionValue` and `useTransform`.

### 💬 Testimonials (`Testimonial.tsx`)
Displays customer reviews or feedback carousel.

Uses CarouselSize to cycle through testimonials smoothly.

Enhances credibility and conversion through social proof.

### Services Section (`Services.tsx`)
Highlights core services: Fast Delivery, Quality Guarantee, Offers, Secure Payments.

Uses Cards with service variant and lucide-react icons.

Each card fades in using framer-motion on scroll for a polished interactio
---



