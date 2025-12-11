
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import type { ClinicDetails } from "@/lib/types";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const workingHoursSchema = z.object({
  day: z.string(),
  open: z.string(),
  close: z.string(),
  isClosed: z.boolean(),
});

const clinicSchema = z.object({
  name: z.string().min(1, "Clinic name is required"),
  description: z.string().optional(),
  status: z.enum(['Active', 'Inactive']),
  address: z.object({
    street: z.string().min(1, "Street address is required"),
    city: z.string().min(1, "City is required"),
    state: z.string().min(1, "State is required"),
    zip: z.string().min(1, "Zip code is required"),
    country: z.string().min(1, "Country is required"),
  }),
  phone: z.string().min(1, "Phone number is required"),
  email: z.string().email("Invalid email address"),
  website: z.string().optional(),
  timezone: z.string().min(1, "Timezone is required"),
  currency: z.string().min(1, "Currency is required"),
  language: z.string().min(1, "Language is required"),
  workingHours: z.array(workingHoursSchema),
});

type ClinicFormValues = z.infer<typeof clinicSchema>;

interface EditClinicFormProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  clinic?: ClinicDetails;
}

export function EditClinicForm({ isOpen, setIsOpen, clinic }: EditClinicFormProps) {
  const { toast } = useToast();

  const form = useForm<ClinicFormValues>({
    resolver: zodResolver(clinicSchema),
    defaultValues: clinic ? {
        ...clinic,
        status: clinic.status as 'Active' | 'Inactive',
    } : undefined
  });
  
  useEffect(() => {
    if (clinic) {
      form.reset({
        ...clinic,
        status: clinic.status as 'Active' | 'Inactive',
      });
    }
  }, [clinic, form, isOpen])

  const onSubmit = (data: ClinicFormValues) => {
    console.log("Clinic data updated:", data);
    toast({
      title: "Clinic Updated",
      description: "The clinic information has been saved successfully.",
    });
    setIsOpen(false);
  };
  
  const daysOfWeek = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Clinic</DialogTitle>
          <DialogDescription>
            Update clinic information, contact details, and settings.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
            
            <div className="space-y-4 p-4 border rounded-lg">
                <h3 className="text-lg font-semibold">Basic Information</h3>
                 <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Clinic Name *</FormLabel>
                        <FormControl>
                            <Input {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                     <FormField
                        control={form.control}
                        name="id"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Clinic Code</FormLabel>
                                <FormControl><Input {...field} readOnly disabled /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                 </div>
                <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                        <Textarea {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                 <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                        <div className="space-y-0.5">
                            <FormLabel>Active</FormLabel>
                        </div>
                        <FormControl>
                            <Switch
                            checked={field.value === 'Active'}
                            onCheckedChange={(checked) => field.onChange(checked ? 'Active' : 'Inactive')}
                            />
                        </FormControl>
                        </FormItem>
                    )}
                />
            </div>
            
            <div className="space-y-4 p-4 border rounded-lg">
                <h3 className="text-lg font-semibold">Address Information</h3>
                 <FormField
                    control={form.control}
                    name="address.street"
                    render={({ field }) => (
                        <FormItem><FormLabel>Street Address *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )}
                />
                <div className="grid md:grid-cols-3 gap-4">
                    <FormField control={form.control} name="address.city" render={({ field }) => (<FormItem><FormLabel>City *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="address.state" render={({ field }) => (<FormItem><FormLabel>State *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="address.zip" render={({ field }) => (<FormItem><FormLabel>Zip Code *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
                 <FormField control={form.control} name="address.country" render={({ field }) => (<FormItem><FormLabel>Country *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            </div>

             <div className="space-y-4 p-4 border rounded-lg">
                <h3 className="text-lg font-semibold">Contact Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="phone" render={({ field }) => (<FormItem><FormLabel>Phone Number *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>Email Address *</FormLabel><FormControl><Input {...field} type="email" /></FormControl><FormMessage /></FormItem>)} />
                </div>
                <FormField control={form.control} name="website" render={({ field }) => (<FormItem><FormLabel>Website (Optional)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            </div>

            <div className="space-y-4 p-4 border rounded-lg">
                <h3 className="text-lg font-semibold">Clinic Settings</h3>
                <div className="grid md:grid-cols-3 gap-4">
                     <FormField control={form.control} name="timezone" render={({ field }) => (<FormItem><FormLabel>Timezone</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                     <FormField control={form.control} name="currency" render={({ field }) => (<FormItem><FormLabel>Currency</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                     <FormField control={form.control} name="language" render={({ field }) => (<FormItem><FormLabel>Language</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
            </div>
            
            <div className="space-y-4 p-4 border rounded-lg">
                <h3 className="text-lg font-semibold">Working Hours</h3>
                <div className="space-y-4">
                {daysOfWeek.map((day, index) => (
                    <FormField
                    key={day}
                    control={form.control}
                    name={`workingHours.${index}`}
                    render={({ field }) => (
                        <FormItem className="flex flex-col md:flex-row items-center justify-between rounded-lg border p-3 gap-4">
                             <div className="flex items-center gap-4">
                                <Checkbox
                                    checked={!field.value.isClosed}
                                    onCheckedChange={(checked) => {
                                        field.onChange({ ...field.value, isClosed: !checked });
                                    }}
                                />
                                <FormLabel className="capitalize w-20">{day}</FormLabel>
                            </div>
                            <div className="flex items-center gap-4 flex-1">
                                <FormControl>
                                    <Input 
                                        type="time" 
                                        value={field.value.open}
                                        onChange={(e) => field.onChange({ ...field.value, open: e.target.value })}
                                        disabled={field.value.isClosed}
                                        className="w-full"
                                    />
                                </FormControl>
                                <span>to</span>
                                <FormControl>
                                    <Input 
                                        type="time" 
                                        value={field.value.close}
                                        onChange={(e) => field.onChange({ ...field.value, close: e.target.value })}
                                        disabled={field.value.isClosed}
                                        className="w-full"
                                    />
                                </FormControl>
                            </div>
                        </FormItem>
                    )}
                    />
                ))}
                </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button type="submit">Update Clinic</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

