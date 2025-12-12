
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function PatientRecordsPage() {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-headline">
                My Medical Records
                </h1>
                <p className="text-muted-foreground">
                View your medical history and test results.
                </p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Medical Records</CardTitle>
                    <CardDescription>A summary of your health information.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground text-center py-12">
                        No medical records found.
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
