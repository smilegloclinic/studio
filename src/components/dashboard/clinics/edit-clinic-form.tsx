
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
  id: z.string().optional(),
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

const defaultWorkingHours = [
    { day: 'monday', open: '09:00', close: '17:00', isClosed: false },
    { day: 'tuesday', open: '09:00', close: '17:00', isClosed: false },
    { day: 'wednesday', open: '09:00', close: '17:00', isClosed: false },
    { day: 'thursday', open: '09:00', close: '17:00', isClosed: false },
    { day: 'friday', open: '09:00', close: '17:00', isClosed: false },
    { day: 'saturday', open: '00:00', close: '00:00', isClosed: true },
    { day: 'sunday', open: '00:00', close: '00:00', isClosed: true },
];

export function EditClinicForm({ isOpen, setIsOpen, clinic }: EditClinicFormProps) {
  const { toast } = useToast();
  const isEditMode = !!clinic;

  const form = useForm<ClinicFormValues>({
    resolver: zodResolver(clinicSchema),
    defaultValues: clinic || {
        name: '',
        description: '',
        status: 'Active',
        address: { street: '', city: '', state: '', zip: '', country: 'United States' },
        phone: '',
        email: '',
        website: '',
        timezone: 'America/New_York',
        currency: 'USD',
        language: 'English',
        workingHours: defaultWorkingHours,
    }
  });
  
  useEffect(() => {
    if (isOpen) {
        if (clinic) {
          form.reset({
            ...clinic,
            status: clinic.status as 'Active' | 'Inactive',
          });
        } else {
            form.reset({
                name: '',
                id: '',
                type: 'Dental',
                description: '',
                status: 'Active',
                address: { street: '', city: '', state: '', zip: '', country: 'United States' },
                phone: '',
                email: '',
                website: '',
                timezone: 'America/New_York',
                currency: 'USD',
                language: 'English',
                workingHours: defaultWorkingHours,
                createdAt: new Date().toISOString()
            })
        }
    }
  }, [clinic, form, isOpen])

  const onSubmit = (data: ClinicFormValues) => {
    if (isEditMode) {
        console.log("Clinic data updated:", data);
        toast({
            title: "Clinic Updated",
            description: "The clinic information has been saved successfully.",
        });
    } else {
         console.log("New clinic data:", data);
        toast({
            title: "Clinic Added",
            description: "The new clinic has been created successfully.",
        });
    }
    setIsOpen(false);
  };
  
  const daysOfWeek = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEditMode ? 'Edit Clinic' : 'Add New Clinic'}</DialogTitle>
          <DialogDescription>
            {isEditMode ? 'Update clinic information, contact details, and settings.' : 'Create a new clinic location with its contact information and settings.'}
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
                            <Input placeholder="Enter clinic name" {...field} />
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
                                <FormControl><Input placeholder="Enter clinic code (e.g., CLN001)" {...field}  /></FormControl>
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
                        <Textarea placeholder="Enter clinic description (optional)" {...field} />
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
                    render={({ field }) => (<FormItem><FormLabel>Street Address *</FormLabel><FormControl><Input placeholder="Enter street address" {...field} /></FormControl><FormMessage /></FormItem>)}
                />
                <div className="grid md:grid-cols-3 gap-4">
                    <FormField control={form.control} name="address.city" render={({ field }) => (<FormItem><FormLabel>City *</FormLabel><FormControl><Input placeholder="City" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="address.state" render={({ field }) => (<FormItem><FormLabel>State *</FormLabel><FormControl><Input placeholder="State" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="address.zip" render={({ field }) => (<FormItem><FormLabel>Zip Code *</FormLabel><FormControl><Input placeholder="Zip Code" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
                 <FormField control={form.control} name="address.country" render={({ field }) => (<FormItem><FormLabel>Country *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            </div>

             <div className="space-y-4 p-4 border rounded-lg">
                <h3 className="text-lg font-semibold">Contact Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="phone" render={({ field }) => (<FormItem><FormLabel>Phone Number *</FormLabel><FormControl><Input placeholder="Enter phone number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>Email Address *</FormLabel><FormControl><Input placeholder="Enter email address" {...field} type="email" /></FormControl><FormMessage /></FormItem>)} />
                </div>
                <FormField control={form.control} name="website" render={({ field }) => (<FormItem><FormLabel>Website (Optional)</FormLabel><FormControl><Input placeholder="https://www.example.com" {...field} /></FormControl><FormMessage /></FormItem>)} />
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
              <Button type="submit">{isEditMode ? 'Update Clinic' : 'Add Clinic'}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
