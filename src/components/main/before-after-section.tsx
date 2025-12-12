
"use client";

import BeforeAfterSlider from "react-before-after-slider-component";
import "react-before-after-slider-component/dist/build.css";
import Image from "next/image";
import Link from "next/link";
import { beforeAfterData } from "@/lib/before-after";
import { Button } from "../ui/button";
import { ChevronRight } from "lucide-react";

export function BeforeAfterSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="container px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 flex flex-col items-center text-center md:items-start md:text-left">
            <div className="inline-block rounded-lg bg-white/20 px-3 py-1 text-sm">
              AFTER BEFORE
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
              Your Complete Guide to Dental Health
            </h2>
             <Button variant="secondary" asChild>
                <Link href="/contact">Contact Now <ChevronRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {beforeAfterData.map((item) => (
              <div key={item.id} className="rounded-lg overflow-hidden shadow-lg">
                <BeforeAfterSlider
                  before={
                    <Image
                      src={item.beforeImage.imageUrl}
                      alt={item.title + " Before"}
                      width={600}
                      height={400}
                      data-ai-hint={item.beforeImage.imageHint}
                      className="object-cover"
                    />
                  }
                  after={
                    <Image
                      src={item.afterImage.imageUrl}
                      alt={item.title + " After"}
                      width={600}
                      height={400}
                      data-ai-hint={item.afterImage.imageHint}
                      className="object-cover"
                    />
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
