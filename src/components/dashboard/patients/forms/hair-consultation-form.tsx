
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
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { Patient } from "@/lib/types";
import { MultiSelectService } from "./multi-select-service";
import { Loader2 } from "lucide-react";

interface HairConsultationFormProps {
  patient: Patient;
  onSave: (data: any) => void;
  onCancel: () => void;
  isSaving?: boolean;
  isReadOnly?: boolean;
}

export function HairConsultationForm({ patient, onSave, onCancel, isSaving, isReadOnly }: HairConsultationFormProps) {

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
                    <Input placeholder="Doctor's name" defaultValue="Dr. Gregory House" disabled={isReadOnly} />
                </FormRow>
                <FormRow label="Doctor's Number">
                    <Input placeholder="Doctor's contact number" defaultValue="555-444-3333" disabled={isReadOnly} />
                </FormRow>
            </div>
            <FormRow label="List of Allergies">
                <Textarea placeholder="e.g., to dyes, medications..." defaultValue={patient.allergies?.join(', ') || "None"} disabled={isReadOnly} />
            </FormRow>
            <FormRow label="Any Current Medication">
                <Textarea placeholder="e.g., blood thinners, supplements" defaultValue="Finasteride 1mg" disabled={isReadOnly} />
            </FormRow>
            {patient.gender === "Female" && (
              <YesNoQuestion id="is-pregnant-hair" label="If Female, Are You or Might You Be Pregnant?" isReadOnly={isReadOnly} />
            )}
             <YesNoQuestion id="is-smoker-hair" label="Do you smoke or consume tobacco?" isReadOnly={isReadOnly} />
        </div>
        
        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Hair Concern: Treatment Needed</h3>
            <MultiSelectService
              category="Hair"
              initialSelectedServices={['hair-002']}
              isReadOnly={isReadOnly}
            />
        </div>

         <div className="space-y-4">
            <h3 className="font-semibold text-lg">Hair & Scalp History</h3>
            <YesNoQuestion id="hair-loss-history" label="Is there a family history of hair loss?" checked="yes" isReadOnly={isReadOnly}/>
            <YesNoQuestion id="scalp-issues" label="Do you experience scalp itching, redness, or dandruff?" checked="yes" isReadOnly={isReadOnly} />
            <YesNoQuestion id="previous-hair-treatment" label="Have you undergone any hair treatments before?" isReadOnly={isReadOnly} />
            <FormRow label="In your words, what are your main concerns about your hair?">
                <Textarea placeholder="e.g., thinning, hair fall, bald patches..." defaultValue="My hair is thinning at the crown and my hairline is receding." disabled={isReadOnly} />
            </FormRow>
             <FormRow label="How did you get to know about our clinic?">
                <Input defaultValue="Recommended by a friend" disabled={isReadOnly} />
            </FormRow>
        </div>
        
        <div className="flex justify-end gap-4">
          <Button variant="outline" onClick={onCancel}>
            {isReadOnly ? "Close" : "Cancel"}
          </Button>
           {!isReadOnly && (
            <Button onClick={() => onSave({})} disabled={isSaving}>
              {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Form
            </Button>
          )}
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

const YesNoQuestion = ({id, label, checked = "no", isReadOnly}: {id: string, label: string, checked?: "yes" | "no", isReadOnly?: boolean}) => (
    <div className="flex items-center justify-between rounded-lg border p-4">
        <Label htmlFor={id}>{label}</Label>
        <RadioGroup defaultValue={checked} className="flex gap-4" id={id} disabled={isReadOnly}>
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
