
"use client";

import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { InvoiceTemplate } from './invoice-template';
import type { Invoice } from '@/lib/types';
import { Download } from 'lucide-react';

interface InvoiceViewDialogProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    invoice: Invoice;
}

export function InvoiceViewDialog({ isOpen, setIsOpen, invoice }: InvoiceViewDialogProps) {
    const componentRef = useRef<HTMLDivElement>(null);
    
    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
        documentTitle: `Invoice-${invoice.id.toUpperCase()}`,
    });

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle>Invoice Details</DialogTitle>
                    <DialogDescription>
                        Viewing invoice {invoice.id.toUpperCase()} for {invoice.patientName}.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex-1 overflow-y-auto">
                    <InvoiceTemplate ref={componentRef} invoice={invoice} />
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setIsOpen(false)}>Close</Button>
                    <Button onClick={handlePrint}>
                        <Download className="mr-2 h-4 w-4" />
                        Download PDF
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
