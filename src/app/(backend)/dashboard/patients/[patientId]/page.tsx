
"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { patients } from "@/lib/data";
import { Patient } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SkinConsultationForm } from "@/components/dashboard/patients/forms/skin-consultation-form";
import { DentalConsultationForm } from "@/components/dashboard/patients/forms/dental-consultation-form";
import { OrthodonticsConsultationForm } from "@/components/dashboard/patients/forms/orthodontics-consultation-form";
import { HairConsultationForm } from "@/components/dashboard/patients/forms/hair-consultation-form";
import { Button } from "@/components/ui/button";
import { FilePlus } from "lucide-react";
import { format, differenceInYears } from "date-fns";
import { SelectFormTypeDialog } from "@/components/dashboard/patients/select-form-type-dialog";

type FormType = "skin" | "dental" | "orthodontics" | "hair";

export default function PatientDetailPage() {
  const params = useParams();
  const patientId = params.patientId as string;
  const patient = patients.find((p) => p.id === patientId);

  const [isSelectFormOpen, setIsSelectFormOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<FormType>("skin");

  if (!patient) {
    return <div>Patient not found.</div>;
  }

  const getAge = (dob: string) => {
    return differenceInYears(new Date(), new Date(dob));
  }

  const lastVisit = patient.treatmentNotes.length > 0 
    ? format(new Date(patient.treatmentNotes[patient.treatmentNotes.length - 1].date), "MMMM d, yyyy")
    : 'Never';

  const handleFormSelect = (formType: FormType) => {
    setActiveTab(formType);
    setIsSelectFormOpen(false); // Ensure dialog closes
  }

  return (
    <>
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Patient Details
        </h1>
        <p className="text-muted-foreground">
          Complete patient information and medical records for {patient.name}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1 flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <InfoItem label="Full Name" value={patient.name} />
                    <InfoItem label="Date of Birth" value={format(new Date(patient.dob), "MMMM d, yyyy")} />
                    <InfoItem label="Age" value={`${getAge(patient.dob)} years`} />
                    <InfoItem label="Gender" value={patient.gender} />
                    <InfoItem label="Blood Group" value={patient.bloodGroup || "Not specified"} />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <InfoItem label="Phone" value={patient.phone} />
                    <InfoItem label="Email" value={patient.email} />
                    <InfoItem label="Address" value={patient.address || "Not specified"} />
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Emergency Contact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <InfoItem label="Name" value={patient.emergencyContact?.name || "Not specified"} />
                    <InfoItem label="Relationship" value={patient.emergencyContact?.relationship || "Not specified"} />
                    <InfoItem label="Phone" value={patient.emergencyContact?.phone || "Not specified"} />
                </CardContent>
            </Card>
        </div>

         <div className="lg:col-span-2 flex flex-col gap-6">
             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 items-stretch">
                <Card>
                    <CardHeader><CardTitle className="text-sm">Total Visits</CardTitle></CardHeader>
                    <CardContent><p className="text-2xl font-bold">{patient.treatmentNotes.length}</p></CardContent>
                </Card>
                 <Card>
                    <CardHeader><CardTitle className="text-sm">Last Visit</CardTitle></CardHeader>
                    <CardContent><p className="text-xl font-bold">{lastVisit}</p></CardContent>
                </Card>
                 <Card>
                    <CardHeader><CardTitle className="text-sm">Status</CardTitle></CardHeader>
                    <CardContent><Badge variant={patient.status === 'active' ? 'default' : 'secondary'}>{patient.status}</Badge></CardContent>
                </Card>
                <Button onClick={() => setIsSelectFormOpen(true)} className="h-full w-full text-lg">
                    <FilePlus className="mr-2 h-6 w-6" /> New Form
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Medical Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <InfoItem label="Height" value={patient.height || 'Not specified'} />
                    <InfoItem label="Weight" value={patient.weight || 'Not specified'} />
                    <InfoItem label="Allergies" value={patient.allergies?.join(', ') || 'None recorded'} />
                    <InfoItem label="Medical History" value={patient.medicalHistory?.join(', ') || 'None recorded'} />
                </CardContent>
            </Card>
         </div>
      </div>
      
       <Card>
        <CardHeader>
            <div className="flex justify-between items-center">
                <div>
                    <CardTitle>Consultation Forms & Notes</CardTitle>
                    <CardDescription>Create and view consultation forms for this patient.</CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent>
             <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as FormType)}>
                <TabsList>
                    <TabsTrigger value="skin">Skin / Aesthetic</TabsTrigger>
                    <TabsTrigger value="dental">General Dental</TabsTrigger>
                    <TabsTrigger value="orthodontics">Orthodontics</TabsTrigger>
                    <TabsTrigger value="hair">Hair</TabsTrigger>
                </TabsList>
                <TabsContent value="skin" className="pt-4">
                    <SkinConsultationForm gender={patient.gender} />
                </TabsContent>
                <TabsContent value="dental" className="pt-4">
                    <DentalConsultationForm gender={patient.gender} />
                </TabsContent>
                <TabsContent value="orthodontics" className="pt-4">
                    <OrthodonticsConsultationForm gender={patient.gender} />
                </TabsContent>
                <TabsContent value="hair" className="pt-4">
                    <HairConsultationForm gender={patient.gender} />
                </TabsContent>
            </Tabs>
        </CardContent>
       </Card>
    </div>
    <SelectFormTypeDialog
        isOpen={isSelectFormOpen}
        setIsOpen={setIsSelectFormOpen}
        onFormSelect={handleFormSelect}
    />
    </>
  );
}

const InfoItem = ({ label, value }: { label: string; value: string | undefined }) => (
    <div className="flex justify-between items-center">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="text-sm text-right">{value}</p>
    </div>
);
