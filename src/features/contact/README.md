# Contact Page Component (Next.js + Tailwind + shadcn/ui)

This module provides a **Contact Page** with:
- ✅ Hero section with background image (`ContactIntro`)
- ✅ Contact form with labels and glass effect (`ContactContent`)
- ✅ Icons using `lucide-react`
- ✅ Styled using Tailwind + shadcn/ui components (`Button`, `Input`, `Label`)

---

## Usage

```tsx
import { ContactIntro, ContactContent } from "@/features/contact";

export default function Contact() {
  return (
    <section className="min-h-screen">
      <ContactIntro />
      <ContactContent />
    </section>
  )
}
