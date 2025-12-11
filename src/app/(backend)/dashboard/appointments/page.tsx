
"use client";

import { useMemo, useState } from "react";
import {
  MoreHorizontal,
  PlusCircle,
  Search,
  Calendar as CalendarIcon,
  CheckCircle,
  XCircle,
  Clock,
  List,
} from "lucide-react";
import { format } from "date-fns";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { appointments as allAppointments } from "@/lib/data";
import { useAppContext } from "@/hooks/use-app-context";
import { AppointmentForm } from "@/components/dashboard/appointments/appointment-form";
import type { Appointment } from "@/lib/types";
import { MonthlyView } from "@/components/dashboard/appointments/calendar/monthly-view";
import { WeeklyView } from "@/components/dashboard/appointments/calendar/weekly-view";
import { DailyView } from "@/components/dashboard/appointments/calendar/daily-view";

export default function AppointmentsPage() {
  const { clinic, role } = useAppContext();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | undefined>(undefined);
  const [currentDate, setCurrentDate] = useState(new Date());

  const appointments = useMemo(() => {
    return allAppointments.filter((appt) => appt.clinicId === clinic?.id);
  }, [clinic]);

  const stats = useMemo(() => {
    const today = new Date();
    const todayStr = today.toISOString().split("T")[0];

    return {
      today: appointments.filter((a) => a.date === todayStr).length,
      completed: appointments.filter((a) => a.status === "Completed").length,
      pending: appointments.filter((a) => a.status === "Scheduled").length,
      cancelled: appointments.filter((a) => a.status === "Cancelled").length,
    };
  }, [appointments]);

  const canEdit = role === "Admin" || role === "Receptionist";

  const handleNewAppointment = () => {
    setSelectedAppointment(undefined);
    setIsFormOpen(true);
  }

  const handleEditAppointment = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setIsFormOpen(true);
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "Scheduled":
        return "default";
      case "Completed":
        return "secondary";
      case "Cancelled":
        return "destructive";
      case "Checked-in":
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
              Appointments
            </h1>
            <p className="text-muted-foreground">
              Manage patient appointments and schedules for {clinic?.name}
            </p>
          </div>
          {canEdit && (
            <Button onClick={handleNewAppointment}>
              <PlusCircle className="mr-2 h-4 w-4" />
              New Appointment
            </Button>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Today's Appointments
              </CardTitle>
              <CalendarIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.today}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.completed}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pending}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cancelled</CardTitle>
              <XCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.cancelled}</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <CardTitle>Appointment Schedule</CardTitle>
                    <CardDescription>
                    Manage and track all patient appointments
                    </CardDescription>
                </div>
                 <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
                    <div className="relative flex-1 md:grow-0">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search by patient or doctor..." className="pl-10 w-full md:w-64" />
                    </div>
                    <Select>
                        <SelectTrigger className="w-full md:w-[160px]">
                        <SelectValue placeholder="All Status" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="scheduled">Scheduled</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                        <SelectItem value="no-show">No Show</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="monthly">
              <TabsList>
                <TabsTrigger value="table"><List className="mr-2 h-4 w-4" />Table</TabsTrigger>
                <TabsTrigger value="daily">Daily</TabsTrigger>
                <TabsTrigger value="weekly">Weekly</TabsTrigger>
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
              </TabsList>
              <TabsContent value="table" className="pt-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patient</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Doctor</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Status</TableHead>
                      {canEdit && (
                        <TableHead className="text-right">Actions</TableHead>
                      )}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {appointments.map((appt) => (
                      <TableRow key={appt.id}>
                        <TableCell className="font-medium">
                          {appt.patientName}
                        </TableCell>
                        <TableCell>{appt.service}</TableCell>
                        <TableCell>{appt.doctor}</TableCell>
                        <TableCell>
                          {format(new Date(appt.date), "PPP")} at {appt.time}
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusBadgeVariant(appt.status)}>
                            {appt.status}
                          </Badge>
                        </TableCell>
                        {canEdit && (
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                  <span className="sr-only">Open menu</span>
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleEditAppointment(appt)}>Edit</DropdownMenuItem>
                                <DropdownMenuItem>Check-in</DropdownMenuItem>
                                <DropdownMenuItem>
                                  Mark as Completed
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive">
                                  Cancel
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        )}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>
              <TabsContent value="daily" className="pt-4">
                <DailyView 
                  date={currentDate} 
                  setDate={setCurrentDate} 
                  appointments={appointments}
                  onNewAppointment={handleNewAppointment}
                  onEditAppointment={handleEditAppointment}
                />
              </TabsContent>
               <TabsContent value="weekly" className="pt-4">
                <WeeklyView 
                  date={currentDate} 
                  setDate={setCurrentDate} 
                  appointments={appointments}
                  onNewAppointment={handleNewAppointment}
                />
              </TabsContent>
              <TabsContent value="monthly" className="pt-4">
                 <MonthlyView 
                    appointments={appointments}
                    onNewAppointment={handleNewAppointment}
                 />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

       <AppointmentForm 
        isOpen={isFormOpen} 
        setIsOpen={setIsFormOpen} 
        appointment={selectedAppointment} 
      />
    </>
  );
}

    