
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Lead } from "@/lib/types";
import { useEffect } from "react";
import { users } from "@/lib/data";

const leadSchema = z.object({
    id: z.string().optional(),
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(1, "Phone number is required"),
    status: z.enum(["New", "Contacted", "Converted", "Lost"]),
    source: z.enum(["Social", "Advertisement", "Walk-in", "Referral", "Website"]),
    serviceInterest: z.string().min(1, "Service interest is required"),
    assignedTo: z.string().min(1, "Please assign to a staff member"),
});

type LeadFormValues = z.infer<typeof leadSchema>;

interface LeadFormProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  lead?: Lead;
  onSave: (data: LeadFormValues) => void;
}

const staffMembers = users.filter(u => u.role !== 'Patient');

export function LeadForm({ isOpen, setIsOpen, lead, onSave }: LeadFormProps) {
  const isEditMode = !!lead;

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: isEditMode ? lead : {
        name: "",
        email: "",
        phone: "",
        status: "New",
        source: "Website",
        serviceInterest: "",
        assignedTo: "",
    }
  });

  useEffect(() => {
    if (isOpen) {
      form.reset(isEditMode ? lead : {
        name: "",
        email: "",
        phone: "",
        status: "New",
        source: "Website",
        serviceInterest: "",
        assignedTo: "",
      });
    }
  }, [isOpen, isEditMode, lead, form]);

  const onSubmit = (data: LeadFormValues) => {
    onSave(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{isEditMode ? "Edit Lead" : "Add New Lead"}</DialogTitle>
          <DialogDescription>
            {isEditMode ? "Update the details for this lead." : "Fill in the information to create a new lead."}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl><Input placeholder="john.doe@example.com" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
               <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl><Input placeholder="123-456-7890" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>
                            <SelectItem value="New">New</SelectItem>
                            <SelectItem value="Contacted">Contacted</SelectItem>
                            <SelectItem value="Converted">Converted</SelectItem>
                            <SelectItem value="Lost">Lost</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="source"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Source</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent>
                                <SelectItem value="Social">Social</SelectItem>
                                <SelectItem value="Advertisement">Advertisement</SelectItem>
                                <SelectItem value="Walk-in">Walk-in</SelectItem>
                                <SelectItem value="Referral">Referral</SelectItem>
                                <SelectItem value="Website">Website</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="serviceInterest"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Service Interest</FormLabel>
                        <FormControl><Input placeholder="e.g., Dental Cleaning" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </div>
             <FormField
                control={form.control}
                name="assignedTo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Assigned To</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select staff member" /></SelectTrigger></FormControl>
                        <SelectContent>
                            {staffMembers.map(staff => (
                                <SelectItem key={staff.id} value={staff.name}>{staff.name} - <span className="text-muted-foreground">{staff.role}</span></SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button type="submit">{isEditMode ? "Save Changes" : "Create Lead"}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
