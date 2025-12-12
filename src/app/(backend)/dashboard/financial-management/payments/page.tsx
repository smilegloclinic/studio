
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  CreditCard,
  DollarSign,
  Calendar,
  CheckCircle,
  AlertCircle,
  Search,
  Link as LinkIcon,
  Plus,
  MoreHorizontal,
} from "lucide-react";
import { RecordPaymentForm } from "@/components/dashboard/payments/record-payment-form";

// Mock data, to be replaced with actual data
const paymentsData = [
  {
    id: "pay_1",
    patientName: "John Doe",
    invoiceId: "inv-001",
    amount: "₹500.00",
    date: "2024-07-20",
    method: "Credit Card",
    status: "Successful",
  },
  {
    id: "pay_2",
    patientName: "Jane Smith",
    invoiceId: "inv-002",
    amount: "₹1200.00",
    date: "2024-07-19",
    method: "UPI",
    status: "Successful",
  },
  {
    id: "pay_3",
    patientName: "Michael Johnson",
    invoiceId: "inv-003",
    amount: "₹300.00",
    date: "2024-07-18",
    method: "Bank Transfer",
    status: "Failed",
  },
  {
    id: "pay_4",
    patientName: "Emily Davis",
    invoiceId: "inv-004",
    amount: "₹850.00",
    date: "2024-07-17",
    method: "Debit Card",
    status: "Successful",
  },
   {
    id: "pay_5",
    patientName: "David Lee",
    invoiceId: "inv-005",
    amount: "₹250.00",
    date: "2024-07-16",
    method: "Cash",
    status: "Successful",
  },
];

export default function PaymentsPage() {
  const [isRecordPaymentOpen, setIsRecordPaymentOpen] = useState(false);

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
              Payment Management
            </h1>
            <p className="text-muted-foreground">
              Track and manage all patient payments and transactions
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <LinkIcon className="mr-2 h-4 w-4" />
              Create Payment Link
            </Button>
            <Button onClick={() => setIsRecordPaymentOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Record Payment
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Payments</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">9</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue (All Time)</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">₹3488.47</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Month Revenue</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹0.00</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Successful</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">6</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Failed</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">1</div>
            </CardContent>
          </Card>
        </div>

        <Card>
            <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row items-center gap-4">
                  <div className="relative flex-1 w-full">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="Search by payment ID, patient name, or invoice..." className="pl-10 w-full" />
                  </div>
                  <div className="flex gap-4 w-full md:w-auto">
                      <Select>
                          <SelectTrigger className="w-full md:w-[150px]">
                          <SelectValue placeholder="All Status" />
                          </SelectTrigger>
                          <SelectContent>
                          <SelectItem value="successful">Successful</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          </SelectContent>
                      </Select>
                      <Select>
                          <SelectTrigger className="w-full md:w-[150px]">
                          <SelectValue placeholder="All Methods" />
                          </SelectTrigger>
                          <SelectContent>
                              <SelectItem value="credit-card">Credit Card</SelectItem>
                              <SelectItem value="bank-transfer">Bank Transfer</SelectItem>
                              <SelectItem value="upi">UPI</SelectItem>
                              <SelectItem value="debit-card">Debit Card</SelectItem>
                              <SelectItem value="cash">Cash</SelectItem>
                          </SelectContent>
                      </Select>
                      <Select>
                          <SelectTrigger className="w-full md:w-[150px]">
                          <SelectValue placeholder="All Time" />
                          </SelectTrigger>
                          <SelectContent>
                          <SelectItem value="today">Today</SelectItem>
                          <SelectItem value="last-7-days">Last 7 Days</SelectItem>
                          <SelectItem value="last-30-days">Last 30 Days</SelectItem>
                          </SelectContent>
                      </Select>
                  </div>
                </div>
            </CardContent>
          </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Payment ID</TableHead>
                  <TableHead>Patient Name</TableHead>
                  <TableHead>Invoice ID</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paymentsData.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium">{payment.id.toUpperCase()}</TableCell>
                    <TableCell>{payment.patientName}</TableCell>
                    <TableCell>{payment.invoiceId.toUpperCase()}</TableCell>
                    <TableCell>{payment.amount}</TableCell>
                    <TableCell>{payment.date}</TableCell>
                    <TableCell>{payment.method}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(payment.status)}>
                        {payment.status}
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
                          <DropdownMenuItem>Download Receipt</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            Refund
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <RecordPaymentForm 
        isOpen={isRecordPaymentOpen}
        setIsOpen={setIsRecordPaymentOpen}
      />
    </>
  );
}
