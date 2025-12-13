
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import type { Invoice } from '@/lib/types';
import { Heart } from 'lucide-react';
import { format } from 'date-fns';

interface InvoiceTemplateProps {
  invoice: Invoice;
}

export const InvoiceTemplate = React.forwardRef<HTMLDivElement, InvoiceTemplateProps>(({ invoice }, ref) => {
    
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  };

  return (
    <div ref={ref} className="p-8 bg-white text-black">
      <Card className="w-full max-w-4xl mx-auto border-none shadow-none">
        <CardHeader className="p-0">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                  <span className="text-2xl font-bold font-headline">ClinicPro</span>
              </div>
              <p className="text-muted-foreground">123 Health St, Lucknow, UP 226010</p>
              <p className="text-muted-foreground">contact@clinicpro.com</p>
              <p className="text-muted-foreground">(555) 123-4567</p>
            </div>
            <div className="text-right">
              <h1 className="text-4xl font-bold uppercase text-primary">Invoice</h1>
              <p className="text-muted-foreground"># {invoice.id.toUpperCase()}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0 mt-8">
            <div className="flex justify-between mb-6">
                <div>
                    <h3 className="font-semibold mb-1">Bill To</h3>
                    <p className="font-bold">{invoice.patientName}</p>
                    {/* Assuming patient details are available or fetched */}
                    <p className="text-muted-foreground">456 Oak Ave, Anytown, USA</p>
                    <p className="text-muted-foreground">{invoice.patientId}@example.com</p>
                </div>
                <div className="text-right">
                    <p><strong className="text-muted-foreground">Invoice Date:</strong> {format(new Date(invoice.date), "PPP")}</p>
                    <p><strong className="text-muted-foreground">Due Date:</strong> {format(new Date(invoice.date), "PPP")}</p>
                     <div className={`mt-2 p-2 rounded-lg text-center font-bold ${invoice.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {invoice.status}
                     </div>
                </div>
            </div>
          
          <Table>
            <TableHeader>
              <TableRow className="bg-muted">
                <TableHead className="w-[300px]">Description</TableHead>
                <TableHead className="text-right">Cost</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoice.items.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{item.description}</TableCell>
                  <TableCell className="text-right">{formatCurrency(item.cost)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          <Separator className="my-6" />
          
          <div className="flex justify-end">
            <div className="w-full max-w-xs space-y-2">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatCurrency(invoice.amount)}</span>
                </div>
                 <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax (0%)</span>
                    <span>{formatCurrency(0)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>{formatCurrency(invoice.amount)}</span>
                </div>
            </div>
          </div>
          
          <div className="mt-12">
            <h3 className="font-semibold mb-2">Notes</h3>
            <p className="text-xs text-muted-foreground">
                Thank you for your business. Please pay the invoice within 15 days.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
});

InvoiceTemplate.displayName = "InvoiceTemplate";
