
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

interface DentalConsultationFormProps {
  patient: Patient;
  onSave: (data: any) => void;
  onCancel: () => void;
  isSaving?: boolean;
  isReadOnly?: boolean;
}

export function DentalConsultationForm({ patient, onSave, onCancel, isSaving, isReadOnly }: DentalConsultationFormProps) {

  return (
    <Card className="border-dashed">
      <CardHeader>
        <CardTitle>General Dental Consultation Form</CardTitle>
        <CardDescription>
          Fill out the details for the dental consultation.
        </CardDescription>
      </CardHeader>
       <CardContent className="space-y-8">
        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Medical History</h3>
            <div className="grid md:grid-cols-2 gap-4">
                <FormRow label="Family Doctor">
                    <Input placeholder="Doctor's name" defaultValue="Dr. John Carter" disabled={isReadOnly} />
                </FormRow>
                <FormRow label="Doctor's Number">
                    <Input placeholder="Doctor's contact number" defaultValue="555-123-4567" disabled={isReadOnly} />
                </FormRow>
            </div>
            <FormRow label="List of Allergies">
                <Textarea placeholder="e.g., Penicillin, Aspirin..." defaultValue={patient.allergies?.join(', ') || 'None'} disabled={isReadOnly} />
            </FormRow>
            <FormRow label="Any Current Medication">
                <Textarea placeholder="e.g., medication for blood pressure" defaultValue="None" disabled={isReadOnly} />
            </FormRow>
             <div className="grid md:grid-cols-3 gap-4">
                <FormRow label="Accidents">
                    <Input placeholder="Any major accidents" defaultValue="None" disabled={isReadOnly} />
                </FormRow>
                <FormRow label="Illness">
                    <Input placeholder="Any chronic illness" defaultValue={patient.medicalHistory?.join(', ') || "None"} disabled={isReadOnly} />
                </FormRow>
                <FormRow label="Operations">
                    <Input placeholder="Any past surgeries" defaultValue="None" disabled={isReadOnly} />
                </FormRow>
            </div>
            {patient.gender === "Female" && (
                <YesNoQuestion id="is-pregnant-dental" label="If Female, Are You or Might You Be Pregnant?" isReadOnly={isReadOnly} />
            )}
            <YesNoQuestion id="is-smoker" label="Do you smoke or chew tobacco?" checked="yes" isReadOnly={isReadOnly} />
        </div>
        
        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Treatment Needed</h3>
            <MultiSelectService
              category="Dental"
              initialSelectedServices={['dental-002', 'dental-001']}
              isReadOnly={isReadOnly}
            />
        </div>

         <div className="space-y-4">
            <h3 className="font-semibold text-lg">Dental History</h3>
            <YesNoQuestion id="face-injury-dental" label="Have There Been Any Injuries to face, mouth or teeth?" isReadOnly={isReadOnly} />
            <YesNoQuestion id="jaw-pain-dental" label="There ever been pain or clicking around your ears or jaw joint?" isReadOnly={isReadOnly} />
            <YesNoQuestion id="has-pain-dental" label="Are you having pain or discomfort at this time?" checked="yes" isReadOnly={isReadOnly} />
            <YesNoQuestion id="dentist-consulted-dental" label="Dentist Been Consulted before?" checked="yes" isReadOnly={isReadOnly} />
            <YesNoQuestion id="dental-treatment-dental" label="Any type of dental treatment?" checked="yes" isReadOnly={isReadOnly} />
            <YesNoQuestion id="missing-teeth-dental" label="Informed of Any Missing or Extra Teeth?" isReadOnly={isReadOnly} />
            <FormRow label="Are you nervous or apprehensive about your dental treatment?">
                <Textarea defaultValue="A little bit nervous about the procedure." disabled={isReadOnly} />
            </FormRow>
             <FormRow label="What treatment do you need?">
                <Textarea defaultValue="I want to get my teeth whitened and a general cleaning." disabled={isReadOnly} />
            </FormRow>
             <FormRow label="May we ask how you heard about our clinic?">
                <Input defaultValue="A friend referral." disabled={isReadOnly} />
            </FormRow>
        </div>

        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Interested for EMI Payment</h3>
            <YesNoQuestion id="emi-option-dental" label="Do you want to take finance for your treatment?" checked="yes" isReadOnly={isReadOnly} />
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
