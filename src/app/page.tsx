import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Calendar,
  Users,
  DollarSign,
  FileText,
  ShieldCheck,
  Bot,
  Building,
} from "lucide-react";
import { placeholderImages } from "@/lib/placeholder-images.json";

const heroImage = placeholderImages.find(p => p.id === 'clinicflow-hero');

export default function Home() {
  const features = [
    {
      icon: <Calendar className="w-8 h-8 text-primary" />,
      title: "Appointment Scheduling",
      description:
        "Manage schedules across multiple clinics and providers with ease.",
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Patient Management",
      description: "A complete view of patient history, records, and information.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      title: "Role-Based Access",
      description: "Secure, granular control over what each team member can see and do.",
    },
    {
      icon: <DollarSign className="w-8 h-8 text-primary" />,
      title: "Billing & Invoicing",
      description: "Streamline financial workflows from invoicing to payment processing.",
    },
    {
      icon: <FileText className="w-8 h-8 text-primary" />,
      title: "EMR",
      description:
        "Secure and accessible electronic medical records for quality patient care.",
    },
    {
      icon: <Bot className="w-8 h-8 text-primary" />,
      title: "AI-Powered Content",
      description:
        "Generate engaging blog topics and patient education materials effortlessly.",
    },
    {
      icon: <Building className="w-8 h-8 text-primary" />,
      title: "Multi-Clinic Support",
      description: "Manage multiple clinic locations from a single, unified platform.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="px-4 lg:px-6 h-16 flex items-center shadow-sm">
        <Link href="#" className="flex items-center justify-center">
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
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link
            href="#features"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Features
          </Link>
          <Link
            href="/dashboard"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Sign In
          </Link>
          <Button asChild>
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gray-50 dark:bg-gray-900">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    The All-In-One Platform for Modern Clinics
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    ClinicFlow provides a unified solution for appointment
                    scheduling, patient management, billing, and more.
                    Streamline your operations and focus on what matters most—your
                    patients.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/dashboard">Go to Dashboard</Link>
                  </Button>
                </div>
              </div>
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  width={600}
                  height={400}
                  data-ai-hint={heroImage.imageHint}
                  className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
                />
              )}
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
                  Key Features
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                  Everything Your Clinic Needs
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  From patient intake to financial reporting, ClinicFlow is
                  designed to optimize every aspect of your clinic's workflow.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3 xl:grid-cols-4 mt-12">
              {features.map((feature, index) => (
                <Card key={index} className="h-full">
                  <CardHeader className="flex flex-col items-center text-center">
                    {feature.icon}
                    <CardTitle className="mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} ClinicFlow. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
