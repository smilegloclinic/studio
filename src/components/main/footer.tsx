
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowUp, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-muted/20 text-foreground">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Logo and Description */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-7 w-7 text-primary"
                >
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                </svg>
                <span className="text-2xl font-bold font-headline">ClinicFlow</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs">
              We're dedicated to providing high-quality, compassionate dental care for patients of all ages from preventive care.
            </p>
            <div className="flex space-x-2">
              <Button variant="outline" size="icon" asChild>
                <Link href="#"><Facebook className="h-4 w-4" /></Link>
              </Button>
               <Button variant="outline" size="icon" asChild>
                <Link href="#"><Linkedin className="h-4 w-4" /></Link>
              </Button>
               <Button variant="outline" size="icon" asChild>
                <Link href="#"><Instagram className="h-4 w-4" /></Link>
              </Button>
               <Button variant="outline" size="icon" asChild>
                <Link href="#"><Youtube className="h-4 w-4" /></Link>
              </Button>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-muted-foreground hover:text-primary">Home Page</Link></li>
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">Appointment</Link></li>
              <li><Link href="/blog" className="text-sm text-muted-foreground hover:text-primary">News & Blog</Link></li>
              <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary">Service</Link></li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Our Services</h4>
            <ul className="space-y-2">
              <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary">General Dental</Link></li>
              <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary">Cosmetic Dental</Link></li>
              <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary">Whitening Care</Link></li>
              <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary">Dental Implants</Link></li>
              <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary">Dental Care</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 mt-1 text-primary" />
                <span className="text-sm text-muted-foreground">+1 123 456 7890</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-1 text-primary" />
                <span className="text-sm text-muted-foreground">421 Allen, Mexico 4233</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 mt-1 text-primary" />
                <span className="text-sm text-muted-foreground">dentistsolution@com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Sub-footer */}
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between relative">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} ClinicFlow, Inc. All Rights Reserved.
          </p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <Link href="#" className="text-xs text-muted-foreground hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-primary">Terms & Conditions</Link>
          </div>
          <Button
            variant="outline"
            size="icon"
            className="absolute -top-5 right-0 rounded-full"
            onClick={scrollToTop}
          >
            <ArrowUp className="h-4 w-4" />
            <span className="sr-only">Scroll to top</span>
          </Button>
        </div>
      </div>
    </footer>
  );
}
