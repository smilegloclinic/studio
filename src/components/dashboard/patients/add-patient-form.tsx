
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
import type { Patient } from "@/lib/types";
import { useEffect } from "react";
import { format, parse } from "date-fns";

const patientSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  dob: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["Male", "Female", "Other"]),
  address: z.string().optional(),
  insurance: z.string().min(1, "Insurance provider is required"),
  bloodGroup: z.string().optional(),
  status: z.enum(['active', 'inactive']).default('active'),
  medicalHistory: z.array(z.string()).optional(),
  treatmentNotes: z.array(z.object({ date: z.string(), note: z.string(), doctor: z.string() })).optional(),
});

type PatientFormValues = z.infer<typeof patientSchema>;

interface AddPatientFormProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onSave: (data: Partial<PatientFormValues>) => void;
  patient?: Patient | null;
}

export function AddPatientForm({ isOpen, setIsOpen, onSave, patient }: AddPatientFormProps) {
  const isEditMode = !!patient;

  const getFormattedDob = (dob: string | undefined) => {
    if (!dob) return "";
    try {
      // Handles both 'yyyy-MM-dd' and full ISO strings
      return format(new Date(dob), "yyyy-MM-dd");
    } catch {
      return "";
    }
  };

  const form = useForm<PatientFormValues>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      dob: "",
      gender: "Male",
      address: "",
      insurance: "",
      bloodGroup: "",
      status: "active",
    }
  });

  useEffect(() => {
    if (isOpen) {
      if (isEditMode && patient) {
        form.reset({
          ...patient,
          dob: getFormattedDob(patient.dob),
          medicalHistory: patient.medicalHistory || [],
          treatmentNotes: patient.treatmentNotes || [],
        });
      } else {
        form.reset({
            name: "",
            email: "",
            phone: "",
            dob: "",
            gender: "Male",
            address: "",
            insurance: "",
            bloodGroup: "",
            status: "active",
            medicalHistory: [],
            treatmentNotes: [],
        });
      }
    }
  }, [isOpen, isEditMode, patient, form]);

  const onSubmit = (data: PatientFormValues) => {
    onSave(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{isEditMode ? "Edit Patient" : "Add New Patient"}</DialogTitle>
          <DialogDescription>
            {isEditMode ? "Update the patient's details." : "Fill in the information to create a new patient record."}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-4">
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
            <div className="grid md:grid-cols-2 gap-4">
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
            </div>
            <div className="grid md:grid-cols-2 gap-4">
               <FormField
                control={form.control}
                name="dob"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date of Birth</FormLabel>
                    <FormControl><Input type="date" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gender</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address</FormLabel>
                    <FormControl><Input placeholder="123 Main St, Anytown, USA" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
             <div className="grid md:grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="insurance"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Insurance Provider</FormLabel>
                        <FormControl><Input placeholder="e.g. Blue Cross" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="bloodGroup"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Blood Group</FormLabel>
                        <FormControl><Input placeholder="e.g. O+" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button type="submit">{isEditMode ? "Save Changes" : "Create Patient"}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
