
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
import { addDays, format } from "date-fns";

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
import { Calendar } from "@/components/ui/calendar";
import { appointments as allAppointments } from "@/lib/data";
import { useAppContext } from "@/hooks/use-app-context";
import { AppointmentForm } from "@/components/dashboard/appointments/appointment-form";
import type { Appointment } from "@/lib/types";

const statusColors: { [key: string]: string } = {
  Scheduled: "bg-blue-500",
  Completed: "bg-green-500",
  Cancelled: "bg-red-500",
  "No Show": "bg-gray-500",
};

export default function AppointmentsPage() {
  const { clinic, role } = useAppContext();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | undefined>(undefined);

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

  const appointmentsByDate = useMemo(() => {
    return appointments.reduce((acc, appt) => {
      (acc[appt.date] = acc[appt.date] || []).push(appt);
      return acc;
    }, {} as Record<string, Appointment[]>);
  }, [appointments]);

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
                    <Button variant="outline" className="w-full md:w-auto">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        All Dates
                    </Button>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="calendar">
              <TabsList>
                <TabsTrigger value="table"><List className="mr-2 h-4 w-4" />Table</TabsTrigger>
                <TabsTrigger value="calendar"><CalendarIcon className="mr-2 h-4 w-4" />Calendar</TabsTrigger>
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
              <TabsContent value="calendar" className="pt-4">
                 <div className="rounded-lg border">
                    <Calendar
                    mode="single"
                    className="p-0 w-full"
                    classNames={{
                      months: "flex flex-col sm:flex-row",
                      month: "space-y-4 p-3",
                      caption_label: "text-lg font-medium",
                      table: "w-full border-collapse",
                      head_row: "flex justify-around mt-2",
                      head_cell: "w-full text-muted-foreground rounded-md font-normal text-[0.8rem]",
                      row: "flex w-full mt-2 justify-around",
                      cell: "h-24 w-full text-center text-sm p-1 relative [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                      day: "h-full w-full p-1.5 font-normal aria-selected:opacity-100 flex flex-col items-start justify-start",
                      day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                      day_today: "bg-accent text-accent-foreground",
                      day_outside: "text-muted-foreground opacity-50",
                    }}
                    components={{
                        DayContent: ({ date }) => {
                        const dayAppointments = appointmentsByDate[format(date, "yyyy-MM-dd")] || [];
                        return (
                          <>
                            <div className="w-full flex justify-between items-center">
                                <span className="text-sm">{format(date, "d")}</span>
                                {canEdit && (
                                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleNewAppointment}>
                                        <PlusCircle className="h-3 w-3" />
                                    </Button>
                                )}
                            </div>
                            <div className="mt-1 w-full space-y-1 overflow-y-auto">
                              {dayAppointments.map(appt => (
                                <div key={appt.id} className={cn("w-full rounded-sm px-1.5 py-0.5 text-xs text-white truncate", statusColors[appt.status] || 'bg-gray-400')}>
                                  {appt.patientName}
                                </div>
                              ))}
                            </div>
                          </>
                        );
                      },
                    }}
                   />
                 </div>
                 <div className="flex items-center justify-end space-x-4 pt-4 text-sm">
                    {Object.entries(statusColors).map(([status, color]) => (
                        <div key={status} className="flex items-center gap-2">
                        <div className={cn("h-3 w-3 rounded-full", color)}></div>
                        <span>{status}</span>
                        </div>
                    ))}
                </div>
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
