
"use client";

import { useState, useMemo, useEffect } from "react";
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
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CalendarIcon, Wand2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { format, addDays } from "date-fns";
import type { Patient } from "@/lib/types";
import { MultiSelectService } from "./multi-select-service";
import { services } from "@/lib/services";

interface OrthodonticsConsultationFormProps {
    patient: Patient;
    onSave: (data: any) => void;
    onCancel: () => void;
    isSaving?: boolean;
    isReadOnly?: boolean;
}

interface EmiInstallment {
  date: Date;
  amount: number;
  balance: number;
}

export function OrthodonticsConsultationForm({ patient, onSave, onCancel, isSaving, isReadOnly }: OrthodonticsConsultationFormProps) {
  const [totalCost, setTotalCost] = useState(0);
  const [initialDeposit, setInitialDeposit] = useState(5000);
  const [numberOfEmis, setNumberOfEmis] = useState(12);
  const [nextSittingDate, setNextSittingDate] = useState<Date | undefined>(new Date());
  const [emiSchedule, setEmiSchedule] = useState<EmiInstallment[]>([]);

  const handleServiceChange = (selected: { id: string; price: number }[]) => {
    const total = selected.reduce((sum, s) => sum + s.price, 0);
    setTotalCost(total);
  };
  
  useEffect(() => {
    // Set initial total cost based on initialSelectedServices prop
    const initialServices = services.filter(s => ['dental-004'].includes(s.id));
    const initialCost = initialServices.reduce((sum, s) => sum + s.price, 0);
    setTotalCost(initialCost);
  }, []);

  const generateSchedule = () => {
    if (!nextSittingDate || totalCost <= 0 || initialDeposit >= totalCost || numberOfEmis <= 0) {
      setEmiSchedule([]);
      return;
    }

    const remainingAmount = totalCost - initialDeposit;
    const emiAmount = remainingAmount / numberOfEmis;
    const schedule: EmiInstallment[] = [];
    let currentDate = nextSittingDate;
    let currentBalance = remainingAmount;

    for (let i = 0; i < numberOfEmis; i++) {
      currentBalance -= emiAmount;
      schedule.push({
        date: currentDate,
        amount: emiAmount,
        balance: currentBalance < 0.01 ? 0 : currentBalance, // Handle floating point inaccuracies
      });
      currentDate = addDays(currentDate, 20);
    }
    setEmiSchedule(schedule);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  };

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
                    <Input placeholder="Doctor's name" defaultValue="Dr. Amy Pond" disabled={isReadOnly} />
                </FormRow>
                <FormRow label="Doctor's Number">
                    <Input placeholder="Doctor's contact number" defaultValue="555-111-2222" disabled={isReadOnly} />
                </FormRow>
            </div>
            <FormRow label="List of Allergies">
                <Textarea placeholder="e.g., Penicillin, Aspirin..." defaultValue={patient.allergies?.join(', ') || "None"} disabled={isReadOnly} />
            </FormRow>
            <FormRow label="Any Current Medication">
                <Textarea placeholder="e.g., medication for blood pressure" defaultValue="Iron supplements" disabled={isReadOnly} />
            </FormRow>
             <div className="grid md:grid-cols-3 gap-4">
                <FormRow label="Accidents">
                    <Input placeholder="Any major accidents" defaultValue="None" disabled={isReadOnly} />
                </FormRow>
                <FormRow label="Illness">
                    <Input placeholder="Any chronic illness" defaultValue={patient.medicalHistory?.join(', ') || "None"} disabled={isReadOnly} />
                </FormRow>
                <FormRow label="Operations">
                    <Input placeholder="Any past surgeries" defaultValue="Appendectomy (2015)" disabled={isReadOnly} />
                </FormRow>
            </div>
            {patient.gender === 'Female' && (
                <YesNoQuestion id="is-pregnant-ortho" label="If Female, Are You or Might You Be Pregnant?" isReadOnly={isReadOnly} />
            )}
        </div>
        
        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Treatment Needed</h3>
            <MultiSelectService
              category="Dental"
              initialSelectedServices={['dental-004']}
              onChange={handleServiceChange}
              isReadOnly={isReadOnly}
            />
        </div>

         <div className="space-y-4">
            <h3 className="font-semibold text-lg">Basic Information</h3>
             <FormRow label="What treatment do you need?">
                <Textarea defaultValue="I want to fix my crooked teeth, interested in Invisalign." disabled={isReadOnly} />
            </FormRow>
             <FormRow label="How did get to know about us?">
                <Input defaultValue="Instagram Ad" disabled={isReadOnly} />
            </FormRow>
        </div>

        <div className="space-y-6">
            <h3 className="font-semibold text-lg">Treatment Finance & EMI Schedule</h3>
            <div className="rounded-lg border p-4 space-y-4 bg-muted/20">
                <YesNoQuestion id="emi-option-ortho" label="Do you want to take finance for your treatment?" checked="yes" isReadOnly={isReadOnly} />
                <div className="grid md:grid-cols-3 gap-4">
                    <FormRow label="Total Amount">
                        <Input type="number" value={totalCost} readOnly className="font-bold" disabled={isReadOnly} />
                    </FormRow>
                    <FormRow label="Initial Deposit">
                        <Input type="number" value={initialDeposit} onChange={e => setInitialDeposit(parseFloat(e.target.value) || 0)} disabled={isReadOnly} />
                    </FormRow>
                     <FormRow label="Number of EMIs">
                        <Input type="number" value={numberOfEmis} onChange={e => setNumberOfEmis(parseInt(e.target.value) || 0)} disabled={isReadOnly} />
                    </FormRow>
                </div>
                 <div className="grid md:grid-cols-2 gap-4 items-end">
                    <FormRow label="Next Sitting Date">
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn("w-full justify-start text-left font-normal", !nextSittingDate && "text-muted-foreground")}
                                    disabled={isReadOnly}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {nextSittingDate ? format(nextSittingDate, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar mode="single" selected={nextSittingDate} onSelect={setNextSittingDate} initialFocus />
                            </PopoverContent>
                        </Popover>
                    </FormRow>
                    <Button onClick={generateSchedule} disabled={isReadOnly}><Wand2 className="mr-2 h-4 w-4" /> Generate EMI Schedule</Button>
                </div>
                {emiSchedule.length > 0 && (
                    <div className="pt-4">
                        <h4 className="font-medium mb-2">Generated EMI & Appointment Schedule</h4>
                        <div className="border rounded-lg overflow-auto max-h-64">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Sitting</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead>EMI Amount</TableHead>
                                        <TableHead>Balance Due</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {emiSchedule.map((installment, index) => (
                                        <TableRow key={index}>
                                            <TableCell className="font-medium">{index + 1}</TableCell>
                                            <TableCell>{format(installment.date, "PPP")}</TableCell>
                                            <TableCell>{formatCurrency(installment.amount)}</TableCell>
                                            <TableCell>{formatCurrency(installment.balance)}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </div>
                )}
            </div>
        </div>
        
        <div className="space-y-4 p-4 border-2 border-dashed rounded-lg bg-muted/20">
            <h3 className="font-semibold text-lg text-center text-primary">Clinical Examination - For Office Use Only</h3>
            <div className="space-y-4">
                <h4 className="font-medium">Physical Status</h4>
                <div className="grid md:grid-cols-4 gap-4">
                    <FormRow label="Build"><Input defaultValue="Average" disabled={isReadOnly} /></FormRow>
                    <FormRow label="Height"><Input defaultValue={patient.height || "175cm"} disabled={isReadOnly} /></FormRow>
                    <FormRow label="Weight"><Input defaultValue={patient.weight || "70kg"} disabled={isReadOnly} /></FormRow>
                    <FormRow label="Body Type"><Input defaultValue="Mesomorph" disabled={isReadOnly} /></FormRow>
                </div>
            </div>
             <div className="space-y-4">
                <h4 className="font-medium">Extra Oral Examination</h4>
                <div className="grid md:grid-cols-3 gap-4">
                    <FormRow label="Shape of Head"><Input defaultValue="Mesocephalic" disabled={isReadOnly} /></FormRow>
                    <FormRow label="Facial Form"><Input defaultValue="Ovoid" disabled={isReadOnly} /></FormRow>
                    <FormRow label="Facial Profile"><Input defaultValue="Slightly Convex" disabled={isReadOnly} /></FormRow>
                    <FormRow label="Facial Symmetry"><Input defaultValue="Symmetrical" disabled={isReadOnly} /></FormRow>
                    <FormRow label="Interlabial Gap"><Input defaultValue="2mm" disabled={isReadOnly} /></FormRow>
                    <FormRow label="Lip Posture & Tonicity"><Input defaultValue="Competent" disabled={isReadOnly} /></FormRow>
                    <FormRow label="Naso Labial Angle"><Input defaultValue="Normal" disabled={isReadOnly} /></FormRow>
                    <FormRow label="Mento Labial Sulcus"><Input defaultValue="Normal" disabled={isReadOnly} /></FormRow>
                    <FormRow label="Smile Arc"><Input defaultValue="Consonant" disabled={isReadOnly} /></FormRow>
                </div>
            </div>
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
