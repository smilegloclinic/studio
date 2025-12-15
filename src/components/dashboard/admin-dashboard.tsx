
"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { useAppContext } from "@/hooks/use-app-context";
import {
  Users,
  DollarSign,
  CalendarCheck,
  UserPlus,
  ArrowUp,
} from "lucide-react";
import { appointments, invoices, leads, patients } from "@/lib/data";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMemo } from "react";

const dailyData = [
    { date: "Mon", revenue: 2000 },
    { date: "Tue", revenue: 2500 },
    { date: "Wed", revenue: 1800 },
    { date: "Thu", revenue: 3200 },
    { date: "Fri", revenue: 2800 },
    { date: "Sat", revenue: 4500 },
    { date: "Sun", revenue: 1500 },
];

const weeklyData = [
  { week: "Week 1", revenue: 15000 },
  { week: "Week 2", revenue: 17500 },
  { week: "Week 3", revenue: 20000 },
  { week: "Week 4", revenue: 18500 },
];

const monthlyData = [
  { month: "Jan", revenue: 18000 },
  { month: "Feb", revenue: 22000 },
  { month: "Mar", revenue: 25000 },
  { month: "Apr", revenue: 27000 },
  { month: "May", revenue: 24000 },
  { month: "Jun", revenue: 30000 },
];

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "hsl(var(--chart-2))",
  },
};

export function AdminDashboard() {
  const { user, clinic } = useAppContext();

  const today = new Date().toISOString().split("T")[0];
  
  const clinicAppointments = useMemo(() => appointments.filter(a => a.clinicId === clinic?.id), [clinic]);
  const clinicInvoices = useMemo(() => invoices.filter(i => i.clinicId === clinic?.id), [clinic]);
  const clinicLeads = useMemo(() => leads.filter(l => l.clinicId === clinic?.id), [clinic]);

  const todaysAppointmentsCount = clinicAppointments.filter((a) => a.date === today).length;
  
  const totalPatients = useMemo(() => {
    const patientIds = new Set(clinicAppointments.map(a => a.patientId));
    return patientIds.size;
  }, [clinicAppointments]);
  
  const monthlyRevenue = useMemo(() => {
    const month = new Date().getMonth();
    const year = new Date().getFullYear();
    return clinicInvoices.filter(i => {
        const invDate = new Date(i.date);
        return invDate.getMonth() === month && invDate.getFullYear() === year;
    }).reduce((sum, inv) => sum + inv.amount, 0);
  }, [clinicInvoices]);
  
  const newPatients = useMemo(() => {
    const patientIdsInClinic = new Set(clinicAppointments.map(a => a.patientId));
    const clinicPatients = patients.filter(p => patientIdsInClinic.has(p.id));
    const month = new Date().getMonth();
    const year = new Date().getFullYear();
    
    return clinicPatients.filter(p => {
        const firstVisit = p.treatmentNotes?.[0]?.date;
        if (!firstVisit) return false;
        const firstVisitDate = new Date(firstVisit);
        return firstVisitDate.getMonth() === month && firstVisitDate.getFullYear() === year;
    }).length;
  }, [clinicAppointments]);

  const recentLeads = clinicLeads.slice(0, 10);
  const recentInvoices = clinicInvoices.slice(0, 5);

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


  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Welcome back, {user.name.split(" ")[0]}!
        </h1>
        <p className="text-muted-foreground">
          Here's a quick overview of what's happening at {clinic?.name} today.
        </p>
      </div>

      {/* Row 1: Four Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Today's Appointments
            </CardTitle>
            <CalendarCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todaysAppointmentsCount}</div>
            <p className="text-xs text-muted-foreground">2 upcoming</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPatients}</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <ArrowUp className="h-3 w-3 mr-1 text-green-500" />
              in this clinic
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              This Month's Revenue
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₹{monthlyRevenue.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">+15.2% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Patients</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{newPatients}</div>
            <p className="text-xs text-muted-foreground">in this month</p>
          </CardContent>
        </Card>
      </div>

      {/* Row 2: Two Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-1 lg:col-span-4">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
             <CardDescription>
                An overview of your revenue.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
             <Tabs defaultValue="monthly">
              <TabsList className="grid w-full grid-cols-3 mb-4">
                <TabsTrigger value="daily">Daily</TabsTrigger>
                <TabsTrigger value="weekly">Weekly</TabsTrigger>
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
              </TabsList>
              <TabsContent value="daily">
                 <ChartContainer config={chartConfig} className="w-full h-[250px]">
                    <BarChart accessibilityLayer data={dailyData}>
                        <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                        <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => `₹${value / 1000}k`} />
                        <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
                    </BarChart>
                </ChartContainer>
              </TabsContent>
               <TabsContent value="weekly">
                 <ChartContainer config={chartConfig} className="w-full h-[250px]">
                    <BarChart accessibilityLayer data={weeklyData}>
                        <XAxis dataKey="week" tickLine={false} axisLine={false} tickMargin={8} />
                        <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => `₹${value / 1000}k`} />
                        <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
                    </BarChart>
                </ChartContainer>
              </TabsContent>
              <TabsContent value="monthly">
                 <ChartContainer config={chartConfig} className="w-full h-[250px]">
                    <BarChart accessibilityLayer data={monthlyData}>
                        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                        <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => `₹${value / 1000}k`} />
                        <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
                    </BarChart>
                </ChartContainer>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
         <Card className="col-span-1 lg:col-span-3">
          <CardHeader>
            <CardTitle>Upcoming Appointments</CardTitle>
            <CardDescription>A list of today's upcoming appointments.</CardDescription>
          </CardHeader>
          <CardContent>
             <p className="text-muted-foreground text-center py-12">
              Upcoming appointments list will be here.
            </p>
          </CardContent>
        </Card>
      </div>

       {/* Row 3: Two Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Upto 10 recent activities.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-center py-12">
              Activity feed will be rendered here.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex justify-between items-center">
            <div>
              <CardTitle>Recent Leads</CardTitle>
              <CardDescription>A list of the 10 most recent leads.</CardDescription>
            </div>
            <Button variant="link" asChild>
              <Link href="/dashboard/leads">View All</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentLeads.map((lead, index) => (
                <div key={index} className="flex items-center">
                    <Avatar className="h-9 w-9">
                        <AvatarFallback>{lead.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="ml-4 space-y-1">
                        <p className="text-sm font-medium leading-none">{lead.name}</p>
                        <p className="text-sm text-muted-foreground">{lead.email}</p>
                    </div>
                    <div className="ml-auto font-medium">
                      <Badge variant="outline">{lead.source}</Badge>
                    </div>
                </div>
            ))}
             {recentLeads.length === 0 && <p className="text-muted-foreground text-center py-12">No leads found for this clinic.</p>}
          </CardContent>
        </Card>
      </div>

      {/* Row 4: Two Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Doctor Availability</CardTitle>
            <CardDescription>Current availability status for doctors.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-center py-12">
              Doctor availability grid will be here.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex justify-between items-center">
            <div>
              <CardTitle>Recent Billing</CardTitle>
              <CardDescription>A list of the 5 most recent invoices.</CardDescription>
            </div>
             <Button variant="link" asChild>
              <Link href="/dashboard/billing">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentInvoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell className="font-medium">{invoice.patientName}</TableCell>
                    <TableCell>₹{invoice.amount.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(invoice.status)}>
                        {invoice.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {recentInvoices.length === 0 && <p className="text-muted-foreground text-center py-12">No invoices found for this clinic.</p>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
