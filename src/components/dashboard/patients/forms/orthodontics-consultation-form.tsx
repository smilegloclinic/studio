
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

interface OrthodonticsConsultationFormProps {
    gender: "Male" | "Female" | "Other";
}

export function OrthodonticsConsultationForm({ gender }: OrthodonticsConsultationFormProps) {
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
                    <Input placeholder="Doctor's name" />
                </FormRow>
                <FormRow label="Doctor's Number">
                    <Input placeholder="Doctor's contact number" />
                </FormRow>
            </div>
            <FormRow label="List of Allergies">
                <Textarea placeholder="e.g., Penicillin, Aspirin..." />
            </FormRow>
            <FormRow label="Any Current Medication">
                <Textarea placeholder="e.g., medication for blood pressure" />
            </FormRow>
             <div className="grid md:grid-cols-3 gap-4">
                <FormRow label="Accidents">
                    <Input placeholder="Any major accidents" />
                </FormRow>
                <FormRow label="Illness">
                    <Input placeholder="Any chronic illness" />
                </FormRow>
                <FormRow label="Operations">
                    <Input placeholder="Any past surgeries" />
                </FormRow>
            </div>
            {gender === 'Female' && (
                <YesNoQuestion id="is-pregnant-ortho" label="If Female, Are You or Might You Be Pregnant?" />
            )}
        </div>
        
        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Please Check The Following: Treatment Needed</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {treatments.map((treatment) => (
                    <div key={treatment} className="flex items-center space-x-2">
                        <Checkbox id={`ortho-treatment-${treatment}`} />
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
                <Textarea />
            </FormRow>
             <FormRow label="How did get to know about us?">
                <Input />
            </FormRow>
        </div>

        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Treatment Finance</h3>
            <YesNoQuestion id="emi-option-ortho" label="Do you want to take finance for your treatment?" />
            <div className="rounded-lg border p-4">
                <Label>Expectation For Treatment Price?</Label>
                <RadioGroup defaultValue="30k-60k" className="flex flex-col sm:flex-row gap-4 mt-2">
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
                    <FormRow label="Build"><Input /></FormRow>
                    <FormRow label="Height"><Input /></FormRow>
                    <FormRow label="Weight"><Input /></FormRow>
                    <FormRow label="Body Type"><Input /></FormRow>
                </div>
            </div>
             <div className="space-y-4">
                <h4 className="font-medium">Extra Oral Examination</h4>
                <div className="grid md:grid-cols-3 gap-4">
                    <FormRow label="Shape of Head"><Input /></FormRow>
                    <FormRow label="Facial Form"><Input /></FormRow>
                    <FormRow label="Facial Profile"><Input /></FormRow>
                    <FormRow label="Facial Symmetry"><Input /></FormRow>
                    <FormRow label="Interlabial Gap"><Input /></FormRow>
                    <FormRow label="Lip Posture & Tonicity"><Input /></FormRow>
                    <FormRow label="Naso Labial Angle"><Input /></FormRow>
                    <FormRow label="Mento Labial Sulcus"><Input /></FormRow>
                    <FormRow label="Smile Arc"><Input /></FormRow>
                </div>
            </div>
        </div>

        <div className="flex justify-end gap-4">
          <Button variant="outline">Cancel</Button>
          <Button>Save Form</Button>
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

const YesNoQuestion = ({id, label}: {id: string, label: string}) => (
    <div className="flex items-center justify-between rounded-lg border p-4">
        <Label htmlFor={id}>{label}</Label>
        <RadioGroup defaultValue="no" className="flex gap-4" id={id}>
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
