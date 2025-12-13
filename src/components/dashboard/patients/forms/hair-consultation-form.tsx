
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

interface HairConsultationFormProps {
  gender: "Male" | "Female" | "Other";
}

export function HairConsultationForm({ gender }: HairConsultationFormProps) {
  const treatments = [
    "Hair Transplant", "PRP", "Mesotherapy", "Low-Level Laser Therapy",
    "Scalp Micropigmentation", "Hair Growth Serums", "Dandruff Treatment", "Other"
  ];

  return (
    <Card className="border-dashed">
      <CardHeader>
        <CardTitle>Hair Consultation Form</CardTitle>
        <CardDescription>
          Fill out the details for the hair and scalp consultation.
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
                <Textarea placeholder="e.g., to dyes, medications..." />
            </FormRow>
            <FormRow label="Any Current Medication">
                <Textarea placeholder="e.g., blood thinners, supplements" />
            </FormRow>
            {gender === "Female" && (
              <YesNoQuestion id="is-pregnant-hair" label="If Female, Are You or Might You Be Pregnant?" />
            )}
             <YesNoQuestion id="is-smoker-hair" label="Do you smoke or consume tobacco?" />
        </div>
        
        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Hair Concern: Treatment Needed</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {treatments.map((treatment) => (
                    <div key={treatment} className="flex items-center space-x-2">
                        <Checkbox id={`hair-treatment-${treatment}`} />
                        <label
                        htmlFor={`hair-treatment-${treatment}`}
                        className="text-sm font-medium leading-none"
                        >
                        {treatment}
                        </label>
                    </div>
                ))}
            </div>
        </div>

         <div className="space-y-4">
            <h3 className="font-semibold text-lg">Hair & Scalp History</h3>
            <YesNoQuestion id="hair-loss-history" label="Is there a family history of hair loss?" />
            <YesNoQuestion id="scalp-issues" label="Do you experience scalp itching, redness, or dandruff?" />
            <YesNoQuestion id="previous-hair-treatment" label="Have you undergone any hair treatments before?" />
            <FormRow label="In your words, what are your main concerns about your hair?">
                <Textarea placeholder="e.g., thinning, hair fall, bald patches..." />
            </FormRow>
             <FormRow label="How did you get to know about our clinic?">
                <Input />
            </FormRow>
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
