

import { Hero } from "@/components/main/hero";
import { BeforeAfterSection } from "@/components/main/before-after-section";
import { BlogSection } from "@/components/main/blog-section";
import { FaqSection } from "@/components/main/faq-section";

export default function Home() {
  return (
    <>      
      <Hero />
      <BeforeAfterSection />
      <BlogSection />
      <FaqSection />
    </>
  );
}
