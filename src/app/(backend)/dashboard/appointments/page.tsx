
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
  Eye,
  Edit,
  Trash2,
  Filter,
  ChevronLeft,
  ChevronRight,
  Download,
} from "lucide-react";
import { format, isSameDay, isWithinInterval, startOfWeek, endOfWeek, addDays, startOfToday } from "date-fns";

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
  DropdownMenuSeparator,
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
import { ViewAppointmentDetails } from "@/components/dashboard/appointments/view-appointment-details";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";


export default function AppointmentsPage() {
  const { clinic, role } = useAppContext();
  const { toast } = useToast();

  // Modal States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isCancelAlertOpen, setIsCancelAlertOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | undefined>(undefined);
  
  // View & Filter States
  const [currentDate, setCurrentDate] = useState(new Date());
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const appointments = useMemo(() => {
    return allAppointments.filter((appt) => appt.clinicId === clinic?.id);
  }, [clinic]);

  const filteredAppointments = useMemo(() => {
    let filtered = appointments;

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter(a => a.status === statusFilter);
    }
    
    // Date filter
    if (dateFilter !== "all") {
        const today = startOfToday();
        let interval: Interval;

        switch (dateFilter) {
            case "today":
                interval = { start: today, end: addDays(today, 1) };
                break;
            case "tomorrow":
                const tomorrow = addDays(today, 1);
                interval = { start: tomorrow, end: addDays(tomorrow, 1) };
                break;
            case "this-week":
                interval = { start: startOfWeek(today), end: endOfWeek(today) };
                break;
            case "next-week":
                const nextWeekStart = startOfWeek(addDays(today, 7));
                interval = { start: nextWeekStart, end: endOfWeek(nextWeekStart) };
                break;
            default:
                interval = { start: new Date(0), end: new Date(8640000000000000) }; // Far future
        }
        filtered = filtered.filter(a => isWithinInterval(new Date(a.date), interval));
    }

    // Search filter
    if (searchTerm) {
      const lowercasedSearch = searchTerm.toLowerCase();
      filtered = filtered.filter(a => 
        a.patientName.toLowerCase().includes(lowercasedSearch) ||
        a.doctor.toLowerCase().includes(lowercasedSearch) ||
        a.service.toLowerCase().includes(lowercasedSearch)
      );
    }
    
    // Sort by date and time
    return filtered.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime() || a.time.localeCompare(b.time));

  }, [appointments, searchTerm, statusFilter, dateFilter]);

  const totalPages = Math.ceil(filteredAppointments.length / pageSize);
  const paginatedAppointments = useMemo(() => {
      const startIndex = (currentPage - 1) * pageSize;
      return filteredAppointments.slice(startIndex, startIndex + pageSize);
  }, [filteredAppointments, currentPage, pageSize]);


  const stats = useMemo(() => {
    const today = new Date().toISOString().split("T")[0];
    return {
      today: appointments.filter((a) => a.date === today).length,
      completed: appointments.filter((a) => a.status === "Completed").length,
      pending: appointments.filter((a) => a.status === "Scheduled" || a.status === "Checked-in").length,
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
  
  const handleViewAppointment = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setIsViewOpen(true);
  }
  
  const handleCancelClick = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setIsCancelAlertOpen(true);
  };
  
  const handleConfirmCancel = () => {
    if (selectedAppointment) {
      // Here you would typically call an API to update the status
      console.log(`Cancelling appointment ${selectedAppointment.id}`);
      toast({
        title: "Appointment Cancelled",
        description: `The appointment for ${selectedAppointment.patientName} has been cancelled.`,
      });
    }
    setIsCancelAlertOpen(false);
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "Scheduled": return "default";
      case "Completed": return "secondary";
      case "Cancelled": return "destructive";
      case "Checked-in": return "outline";
      default: return "default";
    }
  };
  
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  }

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
                <CardTitle className="text-sm font-medium">Today's Appointments</CardTitle>
                <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent><div className="text-2xl font-bold">{stats.today}</div></CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Completed</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent><div className="text-2xl font-bold">{stats.completed}</div></CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent><div className="text-2xl font-bold">{stats.pending}</div></CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Cancelled</CardTitle>
                <XCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent><div className="text-2xl font-bold">{stats.cancelled}</div></CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Filter className="h-5 w-5"/>
                    <CardTitle>Filters & Search</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="flex flex-col md:flex-row gap-4">
                 <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                        placeholder="Search by patient, doctor, or service..." 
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
                        <SelectItem value="Scheduled">Scheduled</SelectItem>
                        <SelectItem value="Completed">Completed</SelectItem>
                        <SelectItem value="Cancelled">Cancelled</SelectItem>
                        <SelectItem value="Checked-in">Checked-in</SelectItem>
                    </SelectContent>
                </Select>
                <Select value={dateFilter} onValueChange={setDateFilter}>
                    <SelectTrigger className="w-full md:w-[180px]">
                        <SelectValue placeholder="All Dates" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Dates</SelectItem>
                        <SelectItem value="today">Today</SelectItem>
                        <SelectItem value="tomorrow">Tomorrow</SelectItem>
                        <SelectItem value="this-week">This Week</SelectItem>
                        <SelectItem value="next-week">Next Week</SelectItem>
                    </SelectContent>
                </Select>
            </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
                <div>
                    <CardTitle>Appointment Schedule</CardTitle>
                    <CardDescription>Manage and track all patient appointments</CardDescription>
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
                <div className="border rounded-md">
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Patient</TableHead>
                        <TableHead>Service</TableHead>
                        <TableHead>Doctor</TableHead>
                        <TableHead>Date & Time</TableHead>
                        <TableHead>Status</TableHead>
                        {canEdit && (<TableHead className="text-right">Actions</TableHead>)}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {paginatedAppointments.map((appt) => (
                        <TableRow key={appt.id}>
                            <TableCell className="font-medium">{appt.patientName}</TableCell>
                            <TableCell>{appt.service}</TableCell>
                            <TableCell>{appt.doctor}</TableCell>
                            <TableCell>{format(new Date(appt.date), "PPP")} at {appt.time}</TableCell>
                            <TableCell><Badge variant={getStatusBadgeVariant(appt.status)}>{appt.status}</Badge></TableCell>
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
                                    <DropdownMenuItem onClick={() => handleViewAppointment(appt)}><Eye className="mr-2 h-4 w-4"/>View Details</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleEditAppointment(appt)}><Edit className="mr-2 h-4 w-4"/>Edit</DropdownMenuItem>
                                    <DropdownMenuItem><Download className="mr-2 h-4 w-4"/>Download Slip</DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={() => handleCancelClick(appt)} className="text-destructive"><Trash2 className="mr-2 h-4 w-4"/>Cancel</DropdownMenuItem>
                                </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                            )}
                        </TableRow>
                        ))}
                    </TableBody>
                    </Table>
                </div>
                 {filteredAppointments.length === 0 && (
                    <div className="text-center text-muted-foreground py-12">
                        No appointments found for the selected filters.
                    </div>
                 )}
                 <div className="flex items-center justify-between mt-4">
                    <div className="text-xs text-muted-foreground">
                        Showing {Math.min((currentPage - 1) * pageSize + 1, filteredAppointments.length)} to {Math.min(currentPage * pageSize, filteredAppointments.length)} of {filteredAppointments.length} appointments
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage <= 1}>
                           <ChevronLeft className="h-4 w-4 mr-1"/> Previous
                        </Button>
                         <Button variant="outline" size="sm" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage >= totalPages}>
                           Next <ChevronRight className="h-4 w-4 ml-1"/>
                        </Button>
                    </div>
                 </div>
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
      
      {selectedAppointment && <ViewAppointmentDetails 
        isOpen={isViewOpen}
        setIsOpen={setIsViewOpen}
        appointment={selectedAppointment}
      />}
      
       <AlertDialog open={isCancelAlertOpen} onOpenChange={setIsCancelAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action will cancel the appointment for {selectedAppointment?.patientName}. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep Appointment</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmCancel} className="bg-red-600 hover:bg-red-700">Cancel Appointment</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
