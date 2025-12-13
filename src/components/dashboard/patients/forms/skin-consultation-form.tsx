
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

interface SkinConsultationFormProps {
  patient: Patient;
  onSave: (data: any) => void;
  onCancel: () => void;
}

export function SkinConsultationForm({ patient, onSave, onCancel }: SkinConsultationFormProps) {
  const treatments = [
    "Hydra Facial", "Vampire Facial", "Acne/Acne Scar", "Pigmentation",
    "Melasma", "Botox & Filler", "Body Whitening", "Chemical Peels",
    "BB Glow", "Skin Rejuvenation", "Thread Lift", "Lip Blush",
    "Lip Color", "Cosmetic Surgeries", "Body Fillers", "Tattoo Removal",
    "Carbon Peel", "Photo Facial", "Laser Hair Removal"
  ];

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
                    <Input placeholder="Doctor's name" defaultValue="Dr. Sarah Connor" />
                </FormRow>
                <FormRow label="Doctor's Number">
                    <Input placeholder="Doctor's contact number" defaultValue="555-987-6543" />
                </FormRow>
            </div>
            <FormRow label="List of Allergies">
                <Textarea placeholder="e.g., Penicillin, Aspirin..." defaultValue={patient.allergies?.join(', ') || "None"} />
            </FormRow>
            <FormRow label="Any Current Medication">
                <Textarea placeholder="e.g., medication for blood pressure" defaultValue="Multivitamins" />
            </FormRow>
             <div className="grid md:grid-cols-3 gap-4">
                <FormRow label="Accidents">
                    <Input placeholder="Any major accidents" defaultValue="None" />
                </FormRow>
                <FormRow label="Illness">
                    <Input placeholder="Any chronic illness" defaultValue={patient.medicalHistory?.join(', ') || "None"} />
                </FormRow>
                <FormRow label="Operations">
                    <Input placeholder="Any past surgeries" defaultValue="Tonsillectomy (2010)" />
                </FormRow>
            </div>
            {patient.gender === "Female" && (
              <YesNoQuestion id="is-pregnant" label="If Female, Are You or Might You Be Pregnant?" />
            )}
        </div>
        
        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Please Check The Following: Treatment Needed</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {treatments.map((treatment) => (
                    <div key={treatment} className="flex items-center space-x-2">
                        <Checkbox id={`treatment-${treatment}`} checked={treatment === 'Acne/Acne Scar' || treatment === 'Chemical Peels'} />
                        <label
                        htmlFor={`treatment-${treatment}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                        {treatment}
                        </label>
                    </div>
                ))}
            </div>
        </div>

         <div className="space-y-4">
            <h3 className="font-semibold text-lg">Skin History</h3>
            <YesNoQuestion id="face-injury" label="Have There Been Any Injuries to face, mouth or teeth?" />
            <YesNoQuestion id="jaw-pain" label="There ever been pain or clicking around your ears or jaw joint?" />
            <YesNoQuestion id="dry-skin" label="Do you have Dry Skin?" checked="yes" />
            <YesNoQuestion id="cosmetologist-consulted" label="Cosmetologist Been Consulted before?" checked="yes" />
            <YesNoQuestion id="cosmetologist-treatment" label="Any type of Cosmetologist treatment?" />
            <YesNoQuestion id="face-scar" label="Informed of Any Facial Scar or Body Scar?" />
            <FormRow label="In Your words, what don’t you like about your skin?">
                <Textarea defaultValue="I have persistent acne on my cheeks and some scarring. My skin also feels very dry sometimes." />
            </FormRow>
             <FormRow label="What treatment do you need?">
                <Textarea defaultValue="Looking for a solution for my acne and the scars it leaves behind."/>
            </FormRow>
             <FormRow label="How did get to know about us?">
                <Input defaultValue="Online search / Google" />
            </FormRow>
        </div>

        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Health Insurance</h3>
            <YesNoQuestion id="emi-option" label="Do you want EMI options for overall treatment?" />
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

const YesNoQuestion = ({id, label, checked = "no"}: {id: string, label: string, checked?: "yes" | "no" }) => (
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
