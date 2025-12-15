
"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { invoices as allInvoices, payments as allPayments } from "@/lib/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SkinConsultationForm } from "@/components/dashboard/patients/forms/skin-consultation-form";
import { DentalConsultationForm } from "@/components/dashboard/patients/forms/dental-consultation-form";
import { OrthodonticsConsultationForm } from "@/components/dashboard/patients/forms/orthodontics-consultation-form";
import { HairConsultationForm } from "@/components/dashboard/patients/forms/hair-consultation-form";
import { Button } from "@/components/ui/button";
import { FilePlus, FileText, Pencil, ScanEye, Receipt, Download, CreditCard, History, CheckCircle, Loader2 } from "lucide-react";
import { format, differenceInYears } from "date-fns";
import { SelectFormTypeDialog } from "@/components/dashboard/patients/select-form-type-dialog";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AddPatientForm } from "@/components/dashboard/patients/add-patient-form";
import type { Patient, SavedForm } from "@/lib/types";

type FormType = "skin" | "dental" | "orthodontics" | "hair";

export default function PatientDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const patientId = params.patientId as string;

  const [patient, setPatient] = useState<Patient | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const [isSelectFormOpen, setIsSelectFormOpen] = useState(false);
  const [activeForm, setActiveForm] = useState<FormType | null>(null);
  const [savedForms, setSavedForms] = useState<SavedForm[]>([]);
  const [editingForm, setEditingForm] = useState<{form: SavedForm, index: number} | null>(null);
  const [isEditPatientModalOpen, setIsEditPatientModalOpen] = useState(false);
  const [isSavingForm, setIsSavingForm] = useState(false);


  const fetchPatient = async () => {
    if (!patientId) return;
    setIsLoading(true);
    try {
      const response = await fetch(`/api/patients/${patientId}`);
      const result = await response.json();
      if (result.success) {
        setPatient(result.data);
        setSavedForms(result.data.consultationForms || []);
      } else {
        toast({ title: "Error", description: "Failed to fetch patient data.", variant: "destructive" });
        setPatient(null);
      }
    } catch (error) {
      toast({ title: "Error", description: "An error occurred while fetching patient data.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPatient();
  }, [patientId]);
  
  useEffect(() => {
    if (patient) {
        setSavedForms(patient.consultationForms || []);
    }
  }, [patient]);


  const patientInvoices = useMemo(() => {
    if (!patientId) return [];
    return allInvoices.filter(i => i.patientId === patientId);
  }, [patientId]);
  
  const paymentStats = useMemo(() => {
    const paidInvoices = patientInvoices.filter(i => i.status === "Paid");
    const pendingInvoices = patientInvoices.filter(i => i.status !== "Paid");

    const totalPaid = paidInvoices.reduce((sum, inv) => sum + inv.amount, 0);
    const totalDue = pendingInvoices.reduce((sum, inv) => sum + inv.amount, 0);
    
    const lastPayment = allPayments
      .filter(p => p.patientId === patientId && p.status === 'Successful')
      .sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
      
    const lastPaymentDate = lastPayment ? format(new Date(lastPayment.date), "PPP") : "No payments yet";

    return { totalPaid, totalDue, lastPaymentDate };
  }, [patientInvoices, patientId]);

  const patientPayments = useMemo(() => {
    if (!patientId) return [];
    return allPayments.filter(p => p.patientId === patientId);
  }, [patientId]);

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold">Patient not found.</h2>
        <p className="text-muted-foreground">The requested patient could not be loaded.</p>
        <Button onClick={() => router.push('/dashboard/patients')} className="mt-4">Go to Patients List</Button>
      </div>
    );
  }

  const getAge = (dob: string) => {
    return differenceInYears(new Date(), new Date(dob));
  }

  const lastVisit = patient.treatmentNotes && patient.treatmentNotes.length > 0 
    ? format(new Date(patient.treatmentNotes[patient.treatmentNotes.length - 1].date), "MMMM d, yyyy")
    : 'Never';

  const handleFormSelect = (formType: FormType) => {
    setEditingForm(null); // Ensure we're not in edit mode
    setActiveForm(formType);
    setIsSelectFormOpen(false);
  }

  const handleSavePatient = async (patientData: Partial<Patient>) => {
    try {
      const response = await fetch(`/api/patients/${patientId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patientData),
      });
      const result = await response.json();
      if (result.success) {
        toast({ title: "Patient Updated", description: "Patient information has been saved successfully." });
        fetchPatient(); // Refetch data to show updates
        setIsEditPatientModalOpen(false);
      } else {
        toast({ title: "Error", description: `Failed to update patient: ${result.error}`, variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "An error occurred while updating the patient.", variant: "destructive" });
    }
  };

  const handleSaveForm = async (formType: FormType, data: any) => {
    if (!patient) return;
    setIsSavingForm(true);

    let updatedForms: SavedForm[];
    if (editingForm !== null && editingForm.index !== -1) {
      // We are editing an existing form
      updatedForms = [...savedForms];
      updatedForms[editingForm.index] = { formType, date: new Date().toISOString(), data };
    } else {
      // We are saving a new form
      const newForm = { formType, date: new Date().toISOString(), data };
      updatedForms = [...savedForms, newForm];
    }
    
    try {
        const response = await fetch(`/api/patients/${patient.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...patient, consultationForms: updatedForms }),
        });
        const result = await response.json();
        if (result.success) {
            toast({
                title: editingForm ? "Form Updated" : "Form Saved",
                description: "The consultation form has been saved to the patient's record.",
            });
            setSavedForms(updatedForms);
            fetchPatient(); // Reload patient data in background
            setActiveForm(null);
            setEditingForm(null);
        } else {
            toast({ title: "Error", description: `Failed to save form: ${result.error}`, variant: "destructive" });
        }
    } catch (error) {
        toast({ title: "Error", description: "An error occurred while saving the form.", variant: "destructive" });
    } finally {
        setIsSavingForm(false);
    }
  };
  
  const handleViewForm = (form: SavedForm) => {
    setEditingForm({form, index: -1}); // Using index -1 to signify view-only mode
    setActiveForm(form.formType);
  }
  
  const handleEditForm = (form: SavedForm, index: number) => {
    setEditingForm({form, index});
    setActiveForm(form.formType);
  }


  const handleCancel = () => {
    setActiveForm(null);
    setEditingForm(null);
  };
  
  const getFormDisplayName = (formType: FormType) => {
    switch(formType) {
        case 'skin': return 'Skin / Aesthetic Consultation';
        case 'dental': return 'General Dental Consultation';
        case 'orthodontics': return 'Orthodontics Consultation';
        case 'hair': return 'Hair Consultation';
    }
  }

  const renderActiveForm = () => {
    if (!patient || !activeForm) return null;
    
    const isReadOnly = editingForm?.index === -1;
    const formData = editingForm ? editingForm.form.data : patient;
    
    const commonProps = {
        patient: formData,
        onSave: (data: any) => handleSaveForm(activeForm, data),
        onCancel: handleCancel,
        isSaving: isSavingForm,
        isReadOnly: isReadOnly,
    };
    
    switch (activeForm) {
      case 'skin':
        return <SkinConsultationForm {...commonProps} />;
      case 'dental':
        return <DentalConsultationForm {...commonProps} />;
      case 'orthodontics':
        return <OrthodonticsConsultationForm {...commonProps} />;
      case 'hair':
        return <HairConsultationForm {...commonProps} />;
      default:
        return null;
    }
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "Successful":
        return "secondary";
      case "Failed":
        return "destructive";
      case "Pending":
        return "outline";
      default:
        return "default";
    }
  };


  return (
    <>
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">
            Patient Details
            </h1>
            <p className="text-muted-foreground">
            Complete patient information and medical records for {patient.name}
            </p>
        </div>
        <Button onClick={() => setIsEditPatientModalOpen(true)}>
            <Pencil className="mr-2 h-4 w-4" />
            Edit Patient
        </Button>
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
                    <CardContent><p className="text-2xl font-bold">{patient.treatmentNotes?.length || 0}</p></CardContent>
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

            <Card>
                <CardHeader>
                    <CardTitle>Payment Details</CardTitle>
                    <CardDescription>An overview of the patient's billing status.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                            <p className="text-sm text-muted-foreground">Total Paid</p>
                            <p className="text-xl font-bold text-green-600">₹{paymentStats.totalPaid.toFixed(2)}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Total Due</p>
                            <p className="text-xl font-bold text-red-600">₹{paymentStats.totalDue.toFixed(2)}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Last Payment</p>
                            <p className="text-md font-semibold">{paymentStats.lastPaymentDate}</p>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t">
                        <Button className="flex-1"><CreditCard className="mr-2 h-4 w-4"/> Make a Payment</Button>
                        <Button variant="outline" className="flex-1"><Download className="mr-2 h-4 w-4"/> Download Invoice</Button>
                        <Button variant="outline" className="flex-1" asChild>
                            <Link href={`/dashboard/financial-management/invoices?patientId=${patient.id}`}>
                                <Receipt className="mr-2 h-4 w-4"/>View Invoices
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>

         </div>
      </div>
      
       <Card>
        <CardHeader>
            <CardTitle>Consultation Forms &amp; Notes</CardTitle>
            <CardDescription>Create and view consultation forms for this patient.</CardDescription>
        </CardHeader>
        <CardContent>
            {activeForm ? (
              <>
                <div className="mb-6 p-4 rounded-lg bg-muted/50 border">
                    <h3 className="text-md font-semibold flex items-center gap-2">
                        <ScanEye className="h-5 w-5 text-primary" />
                        {editingForm?.index === -1 ? 'Now Viewing' : (editingForm ? 'Editing' : 'Creating New')}: {getFormDisplayName(activeForm)}
                    </h3>
                </div>
                {renderActiveForm()}
              </>
            ) : (
              savedForms.length > 0 ? (
                <div className="space-y-4">
                  {savedForms.map((form, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg bg-secondary/30">
                        <div className="flex items-center gap-3">
                            <FileText className="h-5 w-5 text-primary"/>
                            <div>
                                <p className="font-semibold">{getFormDisplayName(form.formType)}</p>
                                <p className="text-sm text-muted-foreground">Saved on {format(new Date(form.date), 'PPP p')}</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                           <Button variant="outline" size="sm" onClick={() => handleViewForm(form)}>View Form</Button>
                           <Button variant="outline" size="sm" onClick={() => handleEditForm(form, index)}>
                             <Pencil className="mr-2 h-4 w-4" />
                             Edit
                           </Button>
                        </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 text-muted-foreground">
                  <p>No consultation forms saved yet. Select a form type to begin.</p>
                </div>
              )
            )}
        </CardContent>
       </Card>

       <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><History className="h-5 w-5" />Payment History</CardTitle>
            <CardDescription>A log of all payments made by this patient.</CardDescription>
          </CardHeader>
          <CardContent>
            {patientPayments.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Payment ID</TableHead>
                    <TableHead>Invoice ID</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {patientPayments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-medium font-mono text-xs">{payment.id.toUpperCase()}</TableCell>
                      <TableCell className="font-mono text-xs">{payment.invoiceId?.toUpperCase()}</TableCell>
                      <TableCell>₹{payment.amount.toFixed(2)}</TableCell>
                      <TableCell>{format(new Date(payment.date), "PPP")}</TableCell>
                      <TableCell>{payment.method}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(payment.status)}>
                          {payment.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
                <div className="text-center py-12 text-muted-foreground">
                    <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-500" />
                    <p>No payment history found for this patient.</p>
                </div>
            )}
          </CardContent>
        </Card>
    </div>
    <SelectFormTypeDialog
        isOpen={isSelectFormOpen}
        setIsOpen={setIsSelectFormOpen}
        onFormSelect={handleFormSelect}
    />
    {patient && <AddPatientForm 
        isOpen={isEditPatientModalOpen} 
        setIsOpen={setIsEditPatientModalOpen}
        onSave={handleSavePatient}
        patient={patient}
      />
    }
    </>
  );
}

const InfoItem = ({ label, value }: { label: string; value: string | undefined }) => (
    <div className="flex justify-between items-center">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="text-sm text-right">{value}</p>
    </div>
);
