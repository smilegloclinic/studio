
"use client";

import { useAppContext } from "@/hooks/use-app-context";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { appointments, invoices, patients } from "@/lib/data";
import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { format } from "date-fns";

export default function PatientDashboardPage() {
  const { user } = useAppContext();

  const patientDetails = useMemo(() => {
    return patients.find(p => p.email === user.email);
  }, [user]);

  const patientAppointments = useMemo(() => {
    return appointments.filter(a => a.patientId === patientDetails?.id);
  }, [patientDetails]);
  
  const patientInvoices = useMemo(() => {
    return invoices.filter(i => i.patientId === patientDetails?.id);
  }, [patientDetails]);

  const upcomingAppointment = useMemo(() => {
      return patientAppointments.filter(a => new Date(a.date) >= new Date() && a.status === 'Scheduled').sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];
  }, [patientAppointments]);

  if (!patientDetails) {
    return <div className="text-center p-8">Could not find patient details.</div>
  }

  return (
    <div className="flex flex-col gap-8">
       <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Welcome, {user.name.split(" ")[0]}!
        </h1>
        <p className="text-muted-foreground">
          Here is a summary of your health records and appointments.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
         <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming Appointment</CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingAppointment ? (
                 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-secondary/50 rounded-lg">
                    <div>
                        <p className="font-bold text-primary text-lg">{format(new Date(upcomingAppointment.date), 'PPPP')} at {upcomingAppointment.time}</p>
                        <p className="text-muted-foreground">With {upcomingAppointment.doctor} for {upcomingAppointment.service}</p>
                    </div>
                    <Button variant="outline" className="mt-4 sm:mt-0">View Details</Button>
                </div>
            ) : (
                <p className="text-muted-foreground text-center py-8">No upcoming appointments.</p>
            )}
          </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Recent Invoice</CardTitle>
            </CardHeader>
            <CardContent>
                {patientInvoices.length > 0 ? (
                    <div className="flex justify-between items-center p-4 border rounded-lg">
                        <div>
                            <p className="font-semibold">{patientInvoices[0].id.toUpperCase()}</p>
                            <p className="text-sm text-muted-foreground">${patientInvoices[0].amount.toFixed(2)} - {patientInvoices[0].status}</p>
                        </div>
                        <Button variant="link" asChild>
                            <Link href="/patient/billing">View All</Link>
                        </Button>
                    </div>
                ) : (
                     <p className="text-muted-foreground text-center">No invoices found.</p>
                )}
            </CardContent>
        </Card>
      </div>

       <div className="grid gap-6 md:grid-cols-1">
         <Card>
            <CardHeader>
                <CardTitle>My Information</CardTitle>
                <CardDescription>A summary of your personal and medical information.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <InfoItem label="Full Name" value={patientDetails.name} />
                    <InfoItem label="Email" value={patientDetails.email} />
                    <InfoItem label="Phone" value={patientDetails.phone} />
                    <InfoItem label="Date of Birth" value={format(new Date(patientDetails.dob), 'MMMM d, yyyy')} />
                </div>
                 <div className="space-y-4">
                    <InfoItem label="Address" value={patientDetails.address} />
                    <InfoItem label="Insurance" value={patientDetails.insurance} />
                    <InfoItem label="Allergies" value={patientDetails.allergies?.join(', ') || 'None'} />
                    <InfoItem label="Medical History" value={patientDetails.medicalHistory?.join(', ') || 'None'} />
                </div>
            </CardContent>
         </Card>
       </div>
    </div>
  );
}


const InfoItem = ({ label, value }: { label: string; value: string | undefined }) => (
    <div>
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="text-md">{value || 'Not specified'}</p>
    </div>
);
