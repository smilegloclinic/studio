
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function PatientBillingPage() {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-headline">
                My Billing
                </h1>
                <p className="text-muted-foreground">
                View your invoices and payment history.
                </p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Invoices</CardTitle>
                    <CardDescription>A list of all your invoices.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground text-center py-12">
                        You have no invoices.
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
