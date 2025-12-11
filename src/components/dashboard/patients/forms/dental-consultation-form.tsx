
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

interface DentalConsultationFormProps {
  gender: "Male" | "Female" | "Other";
}

export function DentalConsultationForm({ gender }: DentalConsultationFormProps) {
    const treatments = [
        "Smile Makeover", "Dental X-RAY", "Tooth Jewellery", "Silver Filling",
        "Teeth Polishing", "Teeth Whitening", "Ultra Sonic Scaling", "Tooth Coloured Filling",
        "Crown/Zirconia", "Bridge", "Removable Teeth", "Root Canal (RCT)",
        "Fixed Teeth", "Denture", "Implant", "Extraction", "Other"
    ];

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
            {gender === "Female" && (
                <YesNoQuestion id="is-pregnant-dental" label="If Female, Are You or Might You Be Pregnant?" />
            )}
            <YesNoQuestion id="is-smoker" label="Do you smoke or chew tobacco?" />
        </div>
        
        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Please Check The Following: Treatment Needed</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {treatments.map((treatment) => (
                    <div key={treatment} className="flex items-center space-x-2">
                        <Checkbox id={`dental-treatment-${treatment}`} />
                        <label
                        htmlFor={`dental-treatment-${treatment}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                        {treatment}
                        </label>
                    </div>
                ))}
            </div>
        </div>

         <div className="space-y-4">
            <h3 className="font-semibold text-lg">Dental History</h3>
            <YesNoQuestion id="face-injury-dental" label="Have There Been Any Injuries to face, mouth or teeth?" />
            <YesNoQuestion id="jaw-pain-dental" label="There ever been pain or clicking around your ears or jaw joint?" />
            <YesNoQuestion id="has-pain-dental" label="Are you having pain or discomfort at this time?" />
            <YesNoQuestion id="dentist-consulted-dental" label="Dentist Been Consulted before?" />
            <YesNoQuestion id="dental-treatment-dental" label="Any type of dental treatment?" />
            <YesNoQuestion id="missing-teeth-dental" label="Informed of Any Missing or Extra Teeth?" />
            <FormRow label="Are you nervous or apprehensive about your dental treatment?">
                <Textarea />
            </FormRow>
             <FormRow label="What treatment do you need?">
                <Textarea />
            </FormRow>
             <FormRow label="May we ask how you heard about our clinic?">
                <Input />
            </FormRow>
        </div>

        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Interested for EMI Payment</h3>
            <YesNoQuestion id="emi-option-dental" label="Do you want to take finance for your treatment?" />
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
