
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 px-4 lg:px-6 h-16 flex items-center shadow-sm bg-background">
      <Link href="/" className="flex items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 text-primary"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
        <span className="ml-2 text-xl font-bold font-headline">ClinicFlow</span>
      </Link>
      <div className="flex-1 flex justify-center">
        <nav className="hidden md:flex gap-4 sm:gap-6">
            {navLinks.map((link) => (
            <Link
                key={link.href}
                href={link.href}
                className={cn(
                "text-sm font-medium hover:underline underline-offset-4",
                pathname.startsWith(link.href) ? "text-primary" : "text-foreground"
                )}
            >
                {link.label}
            </Link>
            ))}
        </nav>
      </div>
      <nav className="flex items-center gap-4 sm:gap-6">
        <Button variant="outline" asChild>
          <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
            <MessageCircle className="mr-2 h-4 w-4" />
            Send WhatsApp
          </a>
        </Button>
        <Button asChild>
          <Link href="/login">Login</Link>
        </Button>
      </nav>
    </header>
  );
}
