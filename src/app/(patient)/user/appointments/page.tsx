
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function PatientAppointmentsPage() {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-headline">
                My Appointments
                </h1>
                <p className="text-muted-foreground">
                View your upcoming and past appointments.
                </p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Appointments</CardTitle>
                    <CardDescription>A list of all your appointments.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground text-center py-12">
                        You have no appointments.
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
