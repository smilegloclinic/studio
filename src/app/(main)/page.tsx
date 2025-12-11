
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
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
import { blogPosts } from "@/lib/data";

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

  const faqs = [
    {
      question: "What is ClinicFlow?",
      answer: "ClinicFlow is an all-in-one platform designed to help modern clinics streamline their operations. It offers features for appointment scheduling, patient management, billing, EMR, and even AI-powered content generation.",
    },
    {
      question: "Is my data secure?",
      answer: "Yes, data security is our top priority. We use industry-standard encryption and role-based access control to ensure that your clinic and patient data is always safe and secure.",
    },
    {
      question: "Can I manage multiple clinic locations?",
      answer: "Absolutely. ClinicFlow is built with multi-clinic support from the ground up. You can manage all your locations from a single, unified dashboard.",
    },
    {
      question: "What kind of support do you offer?",
      answer: "We offer 24/7 email support and dedicated account managers for our enterprise clients. Our goal is to ensure you get the most out of ClinicFlow.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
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

        <section id="blog" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
                  From Our Blog
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                  Latest News and Updates
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Stay up to date with the latest news, articles, and resources from our team of experts.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-2 mt-12">
              {blogPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden">
                   <Link href={`/blog/${post.id}`}>
                    <Image
                        src={post.imageUrl}
                        alt={post.title}
                        width={600}
                        height={340}
                        data-ai-hint={post.imageHint}
                        className="w-full object-cover aspect-video"
                    />
                  </Link>
                  <CardHeader>
                    <CardTitle>
                        <Link href={`/blog/${post.id}`}>{post.title}</Link>
                    </CardTitle>
                    <CardDescription>
                      By {post.author} on {post.date}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground line-clamp-3">
                      {post.content}
                    </p>
                    <Button variant="link" className="px-0 h-auto mt-4" asChild>
                      <Link href={`/blog/${post.id}`}>Read More</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-gray-50 dark:bg-gray-900">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
                  FAQ
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                  Frequently Asked Questions
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Have questions? We've got answers. Here are some of the most common questions we get.
                </p>
              </div>
            </div>
            <div className="mx-auto max-w-3xl mt-12">
                <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                            <AccordionTrigger className="text-lg">{faq.question}</AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">
                            {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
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
