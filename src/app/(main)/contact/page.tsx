
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon, Clock, Mail, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { placeholderImages } from "@/lib/placeholder-images.json";
import { users } from "@/lib/data";

const contactFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  phoneNumber: z.string().min(1, "Phone number is required"),
  email: z.string().email("Invalid email address"),
  service: z.string().min(1, "Please select a service"),
  doctor: z.string().min(1, "Please select a doctor"),
  date: z.date({ required_error: "Please select a date" }),
  message: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const contactImage = placeholderImages.find(p => p.id === 'contact-form-image');

export default function ContactPage() {
  const { toast } = useToast();
  const doctors = users.filter(u => u.role === 'Doctor');

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      phoneNumber: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(data: ContactFormValues) {
    console.log("New Lead Data:", data);
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We will get back to you shortly.",
    });
    form.reset();
  }

  return (
    <div className="bg-muted/20">
        <div className="container mx-auto px-4 py-12 md:py-20">
            <Card className="overflow-hidden shadow-lg">
                <div className="grid md:grid-cols-2">
                    <div className="p-8 md:p-10">
                        <CardHeader className="p-0 mb-6">
                            <CardTitle className="text-3xl font-bold font-headline">Send Us A Message</CardTitle>
                            <CardDescription>
                                Our response time is within 30 minutes during business hours
                            </CardDescription>
                        </CardHeader>
                        <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid sm:grid-cols-2 gap-6">
                                <FormField
                                    control={form.control}
                                    name="firstName"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>First Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="John Doe" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                 <FormField
                                    control={form.control}
                                    name="phoneNumber"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Phone Number</FormLabel>
                                        <FormControl>
                                            <Input placeholder="123-456-7890" {...field} />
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
                                    <FormLabel>Email Address</FormLabel>
                                    <FormControl>
                                        <Input placeholder="you@example.com" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                            <div className="grid sm:grid-cols-2 gap-6">
                               <FormField
                                    control={form.control}
                                    name="service"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Service</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a service" />
                                            </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="preventive-care">Preventive Care</SelectItem>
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
                                    name="doctor"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Doctor</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a doctor" />
                                            </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {doctors.map(doc => (
                                                    <SelectItem key={doc.id} value={doc.name}>{doc.name}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                             <FormField
                                control={form.control}
                                name="date"
                                render={({ field }) => (
                                <FormItem className="flex flex-col">
                                    <FormLabel>Preferred Date</FormLabel>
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
                                            format(field.value, "PPP")
                                            ) : (
                                            <span>Pick a date</span>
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
                             <FormField
                                control={form.control}
                                name="message"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Message</FormLabel>
                                    <FormControl>
                                        <Textarea
                                        placeholder="Tell us a little bit about your needs..."
                                        className="min-h-[120px]"
                                        {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" size="lg" className="w-full">
                                Book an Appointment
                            </Button>
                        </form>
                        </Form>
                    </div>
                     <div className="hidden md:block">
                        {contactImage && (
                            <Image
                                src={contactImage.imageUrl}
                                alt={contactImage.description}
                                width={600}
                                height={800}
                                data-ai-hint={contactImage.imageHint}
                                className="w-full h-full object-cover"
                            />
                        )}
                    </div>
                </div>
            </Card>

            <div className="grid md:grid-cols-3 gap-8 mt-12 md:mt-20">
                <Card className="p-6 text-center">
                    <div className="flex justify-center mb-4">
                        <div className="bg-primary/10 text-primary p-3 rounded-full">
                            <Clock className="w-8 h-8" />
                        </div>
                    </div>
                    <CardTitle className="text-xl mb-2">Contact us</CardTitle>
                    <CardDescription>
                        8708 Technology Forest Pl Suite 125-G, The Woodlands, TX 77381
                    </CardDescription>
                </Card>
                 <Card className="p-6 text-center">
                    <div className="flex justify-center mb-4">
                        <div className="bg-primary/10 text-primary p-3 rounded-full">
                            <Phone className="w-8 h-8" />
                        </div>
                    </div>
                    <CardTitle className="text-xl mb-2">Call or text</CardTitle>
                    <CardDescription>
                        123-456-7890
                    </CardDescription>
                </Card>
                 <Card className="p-6 text-center">
                    <div className="flex justify-center mb-4">
                        <div className="bg-primary/10 text-primary p-3 rounded-full">
                            <Mail className="w-8 h-8" />
                        </div>
                    </div>
                    <CardTitle className="text-xl mb-2">Email us today</CardTitle>
                    <CardDescription>
                        dentistsolution@comdentistsolution.com
                    </CardDescription>
                </Card>
            </div>
        </div>
    </div>
  );
}
