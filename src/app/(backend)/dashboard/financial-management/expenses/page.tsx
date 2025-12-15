
"use client";

import { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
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
  DollarSign,
  Calendar,
  Clock,
  CheckCircle,
  Search,
  FileDown,
  Plus,
  MoreHorizontal,
} from "lucide-react";
import { useAppContext } from "@/hooks/use-app-context";

// Mock data based on the image
const expensesData = [
  {
    id: "exp_1",
    clinicId: "clinic-1",
    title: "Office Supplies",
    category: "Office",
    amount: 350.50,
    paymentMethod: "Credit Card",
    status: "Paid",
    date: "2024-07-15",
    vendor: "Staples",
  },
  {
    id: "exp_2",
    clinicId: "clinic-1",
    title: "Dental Drills",
    category: "Medical Supplies",
    amount: 2500.00,
    paymentMethod: "Bank Transfer",
    status: "Paid",
    date: "2024-07-12",
    vendor: "DentalPro",
  },
  {
    id: "exp_3",
    clinicId: "clinic-2",
    title: "Internet Bill",
    category: "Utilities",
    amount: 1200.00,
    paymentMethod: "UPI",
    status: "Pending",
    date: "2024-07-25",
    vendor: "Airtel",
  },
  {
    id: "exp_4",
    clinicId: "clinic-1",
    title: "Janitorial Services",
    category: "Services",
    amount: 908.79,
    paymentMethod: "Cash",
    status: "Pending",
    date: "2024-07-30",
    vendor: "CleanCo",
  },
  {
    id: "exp_5",
    clinicId: "clinic-2",
    title: "Facebook Ads",
    category: "Marketing",
    amount: 5116.29,
    paymentMethod: "Credit Card",
    status: "Paid",
    date: "2024-07-05",
    vendor: "Meta",
  },
];

export default function ExpensesPage() {
  const { clinic } = useAppContext();
  const [searchTerm, setSearchTerm] = useState("");

  const clinicExpenses = useMemo(() => {
    return expensesData.filter(exp => exp.clinicId === clinic?.id);
  }, [clinic]);

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "Paid":
        return "secondary";
      case "Pending":
        return "outline";
      case "Overdue":
        return "destructive";
      default:
        return "default";
    }
  };
  
  const stats = useMemo(() => {
      const total = clinicExpenses.reduce((sum, exp) => sum + exp.amount, 0);
      const paid = clinicExpenses.filter(e => e.status === 'Paid').reduce((sum, exp) => sum + exp.amount, 0);
      const pending = total - paid;
      return { total, paid, pending, count: clinicExpenses.length, paidCount: clinicExpenses.filter(e => e.status === 'Paid').length, pendingCount: clinicExpenses.filter(e => e.status !== 'Paid').length };
  }, [clinicExpenses]);


  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Expenses
          </h1>
          <p className="text-muted-foreground">
            Manage and track expenses for {clinic?.name}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileDown className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Expense
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{stats.total.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">{stats.count} expenses recorded</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹0.00</div>
            <p className="text-xs text-muted-foreground">0 expenses this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{stats.pending.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">{stats.pendingCount} pending expenses</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paid</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{stats.paid.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">{stats.paidCount} paid expenses</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>
            Filter expenses by category, status, and payment method
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search expenses..."
                className="pl-10 w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <Select>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="office">Office</SelectItem>
                  <SelectItem value="medical">Medical Supplies</SelectItem>
                  <SelectItem value="utilities">Utilities</SelectItem>
                  <SelectItem value="services">Services</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="All Statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="All Payment Methods" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="credit-card">Credit Card</SelectItem>
                  <SelectItem value="bank-transfer">Bank Transfer</SelectItem>
                  <SelectItem value="upi">UPI</SelectItem>
                  <SelectItem value="cash">Cash</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button variant="ghost" onClick={() => setSearchTerm("")}>
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Expenses List</CardTitle>
          <CardDescription>View and manage all clinic expenses</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Payment Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clinicExpenses.map((expense) => (
                <TableRow key={expense.id}>
                  <TableCell className="font-medium">{expense.title}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{expense.category}</Badge>
                  </TableCell>
                  <TableCell>₹{expense.amount.toFixed(2)}</TableCell>
                  <TableCell>{expense.paymentMethod}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(expense.status)}>
                      {expense.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{expense.date}</TableCell>
                  <TableCell>{expense.vendor}</TableCell>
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
                        <DropdownMenuItem>Edit Expense</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
           {clinicExpenses.length === 0 && (
              <div className="text-center text-muted-foreground py-12">
                  No expenses found for this clinic.
              </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
