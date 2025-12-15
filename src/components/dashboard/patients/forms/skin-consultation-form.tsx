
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

interface SkinConsultationFormProps {
  patient: Patient;
  onSave: (data: any) => void;
  onCancel: () => void;
  isSaving?: boolean;
  isReadOnly?: boolean;
}

export function SkinConsultationForm({ patient, onSave, onCancel, isSaving, isReadOnly }: SkinConsultationFormProps) {

  return (
    <Card className="border-dashed">
      <CardHeader>
        <CardTitle>Skin / Aesthetic Consultation Form</CardTitle>
        <CardDescription>
          Fill out the details for the skin consultation.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Medical History</h3>
            <div className="grid md:grid-cols-2 gap-4">
                <FormRow label="Family Doctor">
                    <Input placeholder="Doctor's name" defaultValue="Dr. Sarah Connor" disabled={isReadOnly} />
                </FormRow>
                <FormRow label="Doctor's Number">
                    <Input placeholder="Doctor's contact number" defaultValue="555-987-6543" disabled={isReadOnly} />
                </FormRow>
            </div>
            <FormRow label="List of Allergies">
                <Textarea placeholder="e.g., Penicillin, Aspirin..." defaultValue={patient.allergies?.join(', ') || "None"} disabled={isReadOnly} />
            </FormRow>
            <FormRow label="Any Current Medication">
                <Textarea placeholder="e.g., medication for blood pressure" defaultValue="Multivitamins" disabled={isReadOnly} />
            </FormRow>
             <div className="grid md:grid-cols-3 gap-4">
                <FormRow label="Accidents">
                    <Input placeholder="Any major accidents" defaultValue="None" disabled={isReadOnly} />
                </FormRow>
                <FormRow label="Illness">
                    <Input placeholder="Any chronic illness" defaultValue={patient.medicalHistory?.join(', ') || "None"} disabled={isReadOnly} />
                </FormRow>
                <FormRow label="Operations">
                    <Input placeholder="Any past surgeries" defaultValue="Tonsillectomy (2010)" disabled={isReadOnly} />
                </FormRow>
            </div>
            {patient.gender === "Female" && (
              <YesNoQuestion id="is-pregnant" label="If Female, Are You or Might You Be Pregnant?" isReadOnly={isReadOnly} />
            )}
        </div>
        
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Treatment Needed</h3>
           <MultiSelectService
              category="Skin"
              initialSelectedServices={['skin-004', 'skin-001']}
              isReadOnly={isReadOnly}
            />
        </div>

         <div className="space-y-4">
            <h3 className="font-semibold text-lg">Skin History</h3>
            <YesNoQuestion id="face-injury" label="Have There Been Any Injuries to face, mouth or teeth?" isReadOnly={isReadOnly} />
            <YesNoQuestion id="jaw-pain" label="There ever been pain or clicking around your ears or jaw joint?" isReadOnly={isReadOnly} />
            <YesNoQuestion id="dry-skin" label="Do you have Dry Skin?" checked="yes" isReadOnly={isReadOnly} />
            <YesNoQuestion id="cosmetologist-consulted" label="Cosmetologist Been Consulted before?" checked="yes" isReadOnly={isReadOnly} />
            <YesNoQuestion id="cosmetologist-treatment" label="Any type of Cosmetologist treatment?" isReadOnly={isReadOnly} />
            <YesNoQuestion id="face-scar" label="Informed of Any Facial Scar or Body Scar?" isReadOnly={isReadOnly} />
            <FormRow label="In Your words, what don’t you like about your skin?">
                <Textarea defaultValue="I have persistent acne on my cheeks and some scarring. My skin also feels very dry sometimes." disabled={isReadOnly} />
            </FormRow>
             <FormRow label="What treatment do you need?">
                <Textarea defaultValue="Looking for a solution for my acne and the scars it leaves behind." disabled={isReadOnly} />
            </FormRow>
             <FormRow label="How did get to know about us?">
                <Input defaultValue="Online search / Google" disabled={isReadOnly} />
            </FormRow>
        </div>

        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Health Insurance</h3>
            <YesNoQuestion id="emi-option" label="Do you want EMI options for overall treatment?" isReadOnly={isReadOnly} />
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

const YesNoQuestion = ({id, label, checked = "no", isReadOnly }: {id: string, label: string, checked?: "yes" | "no", isReadOnly?: boolean }) => (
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
