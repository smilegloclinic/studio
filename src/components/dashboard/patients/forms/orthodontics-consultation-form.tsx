
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { Patient } from "@/lib/types";

interface OrthodonticsConsultationFormProps {
    patient: Patient;
    onSave: (data: any) => void;
    onCancel: () => void;
}

export function OrthodonticsConsultationForm({ patient, onSave, onCancel }: OrthodonticsConsultationFormProps) {
    const treatments = ["Metal Braces", "Invisible Braces", "Lingual Braces", "Invisalign", "Other"];

  return (
    <Card className="border-dashed">
      <CardHeader>
        <CardTitle>Orthodontics Consultation Form</CardTitle>
        <CardDescription>
          Fill out the details for the orthodontics consultation.
        </CardDescription>
      </CardHeader>
       <CardContent className="space-y-8">
        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Medical History</h3>
            <div className="grid md:grid-cols-2 gap-4">
                <FormRow label="Family Doctor">
                    <Input placeholder="Doctor's name" defaultValue="Dr. Amy Pond" />
                </FormRow>
                <FormRow label="Doctor's Number">
                    <Input placeholder="Doctor's contact number" defaultValue="555-111-2222" />
                </FormRow>
            </div>
            <FormRow label="List of Allergies">
                <Textarea placeholder="e.g., Penicillin, Aspirin..." defaultValue={patient.allergies?.join(', ') || "None"} />
            </FormRow>
            <FormRow label="Any Current Medication">
                <Textarea placeholder="e.g., medication for blood pressure" defaultValue="Iron supplements" />
            </FormRow>
             <div className="grid md:grid-cols-3 gap-4">
                <FormRow label="Accidents">
                    <Input placeholder="Any major accidents" defaultValue="None" />
                </FormRow>
                <FormRow label="Illness">
                    <Input placeholder="Any chronic illness" defaultValue={patient.medicalHistory?.join(', ') || "None"} />
                </FormRow>
                <FormRow label="Operations">
                    <Input placeholder="Any past surgeries" defaultValue="Appendectomy (2015)" />
                </FormRow>
            </div>
            {patient.gender === 'Female' && (
                <YesNoQuestion id="is-pregnant-ortho" label="If Female, Are You or Might You Be Pregnant?" />
            )}
        </div>
        
        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Please Check The Following: Treatment Needed</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {treatments.map((treatment) => (
                    <div key={treatment} className="flex items-center space-x-2">
                        <Checkbox id={`ortho-treatment-${treatment}`} checked={treatment === 'Invisalign'} />
                        <label
                        htmlFor={`ortho-treatment-${treatment}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                        {treatment}
                        </label>
                    </div>
                ))}
            </div>
        </div>

         <div className="space-y-4">
            <h3 className="font-semibold text-lg">Basic Information</h3>
             <FormRow label="What treatment do you need?">
                <Textarea defaultValue="I want to fix my crooked teeth, interested in Invisalign."/>
            </FormRow>
             <FormRow label="How did get to know about us?">
                <Input defaultValue="Instagram Ad" />
            </FormRow>
        </div>

        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Treatment Finance</h3>
            <YesNoQuestion id="emi-option-ortho" label="Do you want to take finance for your treatment?" checked="yes" />
            <div className="rounded-lg border p-4">
                <Label>Expectation For Treatment Price?</Label>
                <RadioGroup defaultValue="above-60k" className="flex flex-col sm:flex-row gap-4 mt-2">
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="15k-20k" id="price-1" />
                        <Label htmlFor="price-1">15K - 20K</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="30k-60k" id="price-2" />
                        <Label htmlFor="price-2">30K - 60K</Label>
                    </div>
                     <div className="flex items-center space-x-2">
                        <RadioGroupItem value="above-60k" id="price-3" />
                        <Label htmlFor="price-3">Above 60K</Label>
                    </div>
                </RadioGroup>
            </div>
        </div>
        
        <div className="space-y-4 p-4 border-2 border-dashed rounded-lg bg-muted/20">
            <h3 className="font-semibold text-lg text-center text-primary">Clinical Examination - For Office Use Only</h3>
            <div className="space-y-4">
                <h4 className="font-medium">Physical Status</h4>
                <div className="grid md:grid-cols-4 gap-4">
                    <FormRow label="Build"><Input defaultValue="Average" /></FormRow>
                    <FormRow label="Height"><Input defaultValue={patient.height || "175cm"} /></FormRow>
                    <FormRow label="Weight"><Input defaultValue={patient.weight || "70kg"} /></FormRow>
                    <FormRow label="Body Type"><Input defaultValue="Mesomorph" /></FormRow>
                </div>
            </div>
             <div className="space-y-4">
                <h4 className="font-medium">Extra Oral Examination</h4>
                <div className="grid md:grid-cols-3 gap-4">
                    <FormRow label="Shape of Head"><Input defaultValue="Mesocephalic" /></FormRow>
                    <FormRow label="Facial Form"><Input defaultValue="Ovoid" /></FormRow>
                    <FormRow label="Facial Profile"><Input defaultValue="Slightly Convex" /></FormRow>
                    <FormRow label="Facial Symmetry"><Input defaultValue="Symmetrical" /></FormRow>
                    <FormRow label="Interlabial Gap"><Input defaultValue="2mm" /></FormRow>
                    <FormRow label="Lip Posture & Tonicity"><Input defaultValue="Competent" /></FormRow>
                    <FormRow label="Naso Labial Angle"><Input defaultValue="Normal" /></FormRow>
                    <FormRow label="Mento Labial Sulcus"><Input defaultValue="Normal" /></FormRow>
                    <FormRow label="Smile Arc"><Input defaultValue="Consonant" /></FormRow>
                </div>
            </div>
        </div>

        <div className="flex justify-end gap-4">
          <Button variant="outline" onClick={onCancel}>Cancel</Button>
          <Button onClick={() => onSave({})}>Save Form</Button>
        </div>
      </CardContent>
    </Card>
  );
}

const FormRow = ({ label, children }: { label: string, children: React.ReactNode }) => (
    <div className="space-y-2">
        <Label>{label}</Label>
        {children}
    </div>
);

const YesNoQuestion = ({id, label, checked = "no"}: {id: string, label: string, checked?: "yes" | "no"}) => (
    <div className="flex items-center justify-between rounded-lg border p-4">
        <Label htmlFor={id}>{label}</Label>
        <RadioGroup defaultValue={checked} className="flex gap-4" id={id}>
            <div className="flex items-center space-x-2">
                <RadioGroupItem value="yes" id={`${id}-yes`} />
                <Label htmlFor={`${id}-yes`}>Yes</Label>
            </div>
            <div className="flex items-center space-x-2">
                <RadioGroupItem value="no" id={`${id}-no`} />
                <Label htmlFor={`${id}-no`}>No</Label>
            </div>
        </RadioGroup>
    </div>
)
