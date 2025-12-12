

import { Hero } from "@/components/main/hero";
import { BeforeAfterSection } from "@/components/main/before-after-section";
import { BlogSection } from "@/components/main/blog-section";
import { FaqSection } from "@/components/main/faq-section";

export default function Home() {
  return (
    <div className="flex flex-col item-center min-h-screen bg-background">
      <main className="flex-1">
        <Hero />

        <BeforeAfterSection />

        <BlogSection />

        <FaqSection />
      </main>
    </div>
  );
}
