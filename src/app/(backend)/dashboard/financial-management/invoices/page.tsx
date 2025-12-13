
"use client";

import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Search,
  Plus,
  FileDown,
  MoreHorizontal,
} from "lucide-react";
import { invoices as allInvoices, patients } from "@/lib/data";
import type { Invoice } from '@/lib/types';
import { format } from "date-fns";

function InvoicesPageContent() {
  const searchParams = useSearchParams();
  const patientIdFilter = searchParams.get('patientId');
  const patientName = useMemo(() => {
    if (!patientIdFilter) return 'All Patients';
    return patients.find(p => p.id === patientIdFilter)?.name || 'Unknown Patient';
  }, [patientIdFilter]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredInvoices = useMemo(() => {
    let invoices = allInvoices;

    if (patientIdFilter) {
      invoices = invoices.filter(inv => inv.patientId === patientIdFilter);
    }
    
    if (statusFilter !== "all") {
        invoices = invoices.filter(inv => inv.status === statusFilter);
    }
    
    if (searchTerm) {
        const lowercasedSearch = searchTerm.toLowerCase();
        invoices = invoices.filter(inv => 
            inv.patientName.toLowerCase().includes(lowercasedSearch) ||
            inv.id.toLowerCase().includes(lowercasedSearch)
        );
    }

    return invoices;
  }, [patientIdFilter, statusFilter, searchTerm]);

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "Paid": return "secondary";
      case "Pending": return "default";
      case "Overdue": return "destructive";
      default: return "outline";
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Invoices</h1>
          <p className="text-muted-foreground">
            Manage and view invoices for {patientName}.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><FileDown className="mr-2 h-4 w-4" /> Export</Button>
          <Button><Plus className="mr-2 h-4 w-4" /> Create Invoice</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by invoice ID or patient name..." 
              className="pl-10" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="Paid">Paid</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Invoice List</CardTitle>
          <CardDescription>
            A list of {patientIdFilter ? `invoices for ${patientName}` : 'all invoices'}.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInvoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-medium font-mono text-xs">{invoice.id.toUpperCase()}</TableCell>
                  <TableCell>{invoice.patientName}</TableCell>
                  <TableCell>₹{invoice.amount.toFixed(2)}</TableCell>
                  <TableCell>{format(new Date(invoice.date), "PPP")}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(invoice.status)}>
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Mark as Paid</DropdownMenuItem>
                        <DropdownMenuItem>Send Reminder</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filteredInvoices.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No invoices found for the selected filters.
            </div>
          )}
        </CardContent>
      </Card>

    </div>
  );
}

export default function InvoicesPage() {
    return (
        <React.Suspense fallback={<div>Loading invoices...</div>}>
            <InvoicesPageContent />
        </React.Suspense>
    )
}
