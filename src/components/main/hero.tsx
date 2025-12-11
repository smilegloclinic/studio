
"use client";

import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { CalendarIcon, ChevronRight } from "lucide-react";

import { placeholderImages } from "@/lib/placeholder-images.json";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const appointmentFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  date: z.date({ required_error: "Please select a date" }),
  service: z.string().min(1, "Please select a service"),
});

type AppointmentFormValues = z.infer<typeof appointmentFormSchema>;

const heroImage = placeholderImages.find(p => p.id === 'dental-hero-graphic');

export function Hero() {
  const { toast } = useToast();
  const form = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentFormSchema),
    defaultValues: {
        firstName: "",
        lastName: "",
        email: "",
        service: "preventive-dentistry",
    }
  });

  function onSubmit(data: AppointmentFormValues) {
    console.log("New Appointment Lead Data:", data);
    toast({
      title: "Appointment Request Sent!",
      description: "We've received your request. We will contact you shortly to confirm your booking.",
    });
    form.reset();
  }

  return (
    <section className="relative w-full bg-primary text-primary-foreground overflow-hidden">
        <div className="container px-4 md:px-6 pt-12 md:pt-24 lg:pt-32">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
                <div className="flex flex-col justify-center space-y-4">
                    <div className="inline-block rounded-full bg-white/20 px-4 py-1 text-sm self-start">
                        CONFIDENT SMILE BEGINS HERE
                    </div>
                    <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                        Your Trusted Dental Clinic
                    </h1>
                    <p className="max-w-[600px] text-primary-foreground/80 md:text-xl">
                        Our dedicated team of professionals is committed to delivering personalized, high-quality dental care that is comfortable & friendly.
                    </p>
                    <div className="flex gap-4">
                         <Button asChild size="lg" variant="secondary">
                            <Link href="/about">Learn More <ChevronRight className="ml-2 h-5 w-5" /></Link>
                        </Button>
                    </div>
                </div>
                 <div className="relative hidden md:block">
                    {heroImage && (
                        <Image
                        src={heroImage.imageUrl}
                        alt={heroImage.description}
                        width={600}
                        height={600}
                        data-ai-hint={heroImage.imageHint}
                        className="mx-auto"
                        />
                    )}
                </div>
            </div>
        </div>
        <div className="relative mt-12 lg:-mt-16">
             <div className="container px-4 md:px-6">
                <div className="bg-background text-foreground p-8 rounded-t-xl max-w-4xl mx-auto shadow-2xl">
                    <h3 className="text-2xl font-bold mb-6">Book An Appointment</h3>
                     <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid sm:grid-cols-2 gap-6">
                                <FormField
                                    control={form.control}
                                    name="firstName"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormControl>
                                            <Input placeholder="First Name" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="lastName"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormControl>
                                            <Input placeholder="Last Name" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                             <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormControl>
                                        <Input placeholder="Your Email" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                            <div className="grid sm:grid-cols-2 gap-6 items-start">
                                 <FormField
                                    control={form.control}
                                    name="service"
                                    render={({ field }) => (
                                        <FormItem>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a service" />
                                            </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="preventive-dentistry">Preventive Dentistry</SelectItem>
                                                <SelectItem value="cosmetic-dentistry">Cosmetic Dentistry</SelectItem>
                                                <SelectItem value="restorative-dentistry">Restorative Dentistry</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="date"
                                    render={({ field }) => (
                                    <FormItem className="flex flex-col">
                                        <Popover>
                                        <PopoverTrigger asChild>
                                            <FormControl>
                                            <Button
                                                variant={"outline"}
                                                className={cn(
                                                "pl-3 text-left font-normal",
                                                !field.value && "text-muted-foreground"
                                                )}
                                            >
                                                {field.value ? (
                                                format(field.value, "MM/dd/yyyy")
                                                ) : (
                                                <span>mm/dd/yyyy</span>
                                                )}
                                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                            </Button>
                                            </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                            mode="single"
                                            selected={field.value}
                                            onSelect={field.onChange}
                                            initialFocus
                                            />
                                        </PopoverContent>
                                        </Popover>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                            </div>
                            <Button type="submit" size="lg" className="w-full">
                                Book Now <ChevronRight className="ml-2 h-5 w-5" />
                            </Button>
                        </form>
                    </Form>
                </div>
             </div>
        </div>
    </section>
  );
}
