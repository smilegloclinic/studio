
"use client";

import React from 'react';
import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Invoice } from '@/lib/types';
import { format } from 'date-fns';
import { getPlaceholderImage } from '@/lib/placeholder-images';

interface InvoiceTemplateProps {
  invoice: Invoice;
}

export const InvoiceTemplate = React.forwardRef<HTMLDivElement, InvoiceTemplateProps>(({ invoice }, ref) => {
    
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  };
  
  const logo = getPlaceholderImage('smile-and-glo-logo');
  const subtotal = invoice.items.reduce((sum, item) => sum + item.cost, 0);
  const discount = 0; // Assuming no discount for now
  const total = subtotal - discount;

  // Create enough empty rows to fill the table
  const emptyRows = Array.from({ length: Math.max(0, 10 - invoice.items.length) });

  return (
    <div ref={ref} className="p-4 bg-white text-black text-[10px] leading-snug w-[210mm] min-h-[297mm] mx-auto shadow-lg">
      <Card className="w-full h-full border-none shadow-none">
        <CardContent className="p-8">
            {/* Header */}
            <div className="flex justify-between items-start mb-8">
                <div className="text-[11px]">
                    <h1 className="font-bold text-lg text-blue-700">Smile & Glo Esthetic Wellness Clinic</h1>
                    <p>C-1017, Church Road, B Block, Indira Nagar,</p>
                    <p>Lucknow UP INDIA-226016</p>
                    <p className="text-blue-600 underline mt-2">info@smileglo.in</p>
                    <p>+91 9336837549</p>
                </div>
                 <div className="w-48">
                    <Image src={logo.imageUrl} alt={logo.description} width={200} height={100} data-ai-hint={logo.imageHint} />
                </div>
            </div>

            {/* Main Content */}
            <div className="flex">
                {/* Vertical Invoice Text */}
                <div className="flex items-center justify-center -rotate-90 origin-top-left -translate-y-full">
                    <span className="text-4xl font-bold tracking-widest text-gray-500 whitespace-nowrap">INVOICE #{invoice.id.split('-').pop()}</span>
                </div>

                <div className="flex-1 ml-12">
                    {/* Bill To Details */}
                    <div className="grid grid-cols-3 gap-4 mb-8">
                        <div className="col-span-1">
                            <p className="font-bold text-blue-700">BILL TO</p>
                            <p className="font-semibold">{invoice.patientName}</p>
                            <p className="font-bold text-blue-700 mt-2">ADDRESS</p>
                            <p>Chilaula Bakkas</p>
                            <p>Lucknow UP INDIA</p>
                        </div>
                        <div className="col-span-1">
                            <p className="font-bold text-blue-700">PHONE NUMBER</p>
                            <p>8826647847</p>
                        </div>
                        <div className="col-span-1 text-right">
                            <p><strong className="font-normal">Invoice Date:</strong> {format(new Date(invoice.date), "dd/MM/yyyy")}</p>
                            <p><strong className="font-normal">Due Date:</strong> NIL</p>
                        </div>
                    </div>
                    
                    {/* Items Table */}
                    <Table className="border">
                        <TableHeader>
                            <TableRow className="bg-blue-800 hover:bg-blue-800 text-white">
                                <TableHead className="text-white border-r">DESCRIPTION</TableHead>
                                <TableHead className="text-white border-r w-20 text-center">QTY</TableHead>
                                <TableHead className="text-white border-r w-32 text-right">UNIT PRICE</TableHead>
                                <TableHead className="text-white w-32 text-right">TOTAL</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {invoice.items.map((item, index) => (
                                <TableRow key={index} className="bg-gray-100">
                                    <TableCell className="font-medium border-r">{item.description}</TableCell>
                                    <TableCell className="text-center border-r">1</TableCell>
                                    <TableCell className="text-right border-r">{formatCurrency(item.cost)}</TableCell>
                                    <TableCell className="text-right">{formatCurrency(item.cost)}</TableCell>
                                </TableRow>
                            ))}
                             {emptyRows.map((_, index) => (
                                <TableRow key={`empty-${index}`} className="bg-gray-100 h-[30px]">
                                    <TableCell className="border-r">&nbsp;</TableCell>
                                    <TableCell className="border-r">&nbsp;</TableCell>
                                    <TableCell className="border-r">&nbsp;</TableCell>
                                    <TableCell>&nbsp;</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    {/* Totals */}
                    <div className="flex justify-between items-start mt-8">
                        <div>
                             <p className="font-semibold">Thank you for your business!</p>
                        </div>
                         <div className="w-1/3">
                            <div className="flex justify-between mb-2">
                                <span>SUBTOTAL</span>
                                <span>{formatCurrency(subtotal)}</span>
                            </div>
                            <div className="flex justify-between mb-2">
                                <span>DISCOUNT</span>
                                <span>{formatCurrency(discount)}</span>
                            </div>
                            <div className="flex justify-between border-t border-b py-1 border-black mb-2">
                                <span>SUBTOTAL LESS DISCOUNT</span>
                                <span>{formatCurrency(total)}</span>
                            </div>
                             <div className="flex justify-between bg-blue-100 p-2 font-bold text-base">
                                <span>Balance Paid</span>
                                <span>{formatCurrency(total)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="mt-16 pt-4 border-t border-gray-300">
                 <p className="font-bold text-blue-700">Terms & Instructions</p>
                 <p>All Payment Pre Made Online OR Cash</p>
                 <p>In case of any query mail us <span className="text-blue-600 underline">info@smileglo.in</span> or undelivered return to "Smile & Glo Esthetic Wellness Clinic" - C-1017, Church Road, B Block, Indira Nagar, Lucknow, UP, India - 226001</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
});

InvoiceTemplate.displayName = "InvoiceTemplate";
