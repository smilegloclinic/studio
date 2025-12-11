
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
  Calendar,
  PersonStanding,
  ClipboardCheck,
  Phone,
  Clock,
  Users,
  ListTodo,
  Star,
  Zap,
  PhoneForwarded,
  Smile,
} from "lucide-react";
import { appointments, patients } from "@/lib/data";
import { useMemo } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "../ui/badge";

export function ReceptionistDashboard() {
  const { user, clinic } = useAppContext();

  const today = new Date().toISOString().split("T")[0];

  const clinicAppointments = useMemo(
    () => appointments.filter((a) => a.clinicId === clinic?.id),
    [clinic]
  );

  const todaysAppointments = clinicAppointments.filter((a) => a.date === today);

  const stats = {
    todaysAppointments: todaysAppointments.length,
    walkIns: 2, // Dummy data
    pendingCheckIns: todaysAppointments.filter(a => a.status === 'Scheduled').length,
    callsToday: 15, // Dummy data
  };

  const upcomingAppointments = clinicAppointments
    .filter(a => new Date(a.date) >= new Date() && a.status === 'Scheduled')
    .sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  const currentPatientIds = useMemo(() => {
    return new Set(todaysAppointments.filter(a => a.status === 'Checked-in').map(a => a.patientId));
  }, [todaysAppointments]);

  const currentPatients = patients.filter(p => currentPatientIds.has(p.id));

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Receptionist Dashboard
        </h1>
        <p className="text-muted-foreground">
          A summary of your activities for {clinic?.name}.
        </p>
      </div>

      {/* Row 1: Four Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Appointments</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.todaysAppointments}</div>
            <p className="text-xs text-muted-foreground">Total appointments scheduled</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Walk-ins</CardTitle>
            <PersonStanding className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.walkIns}</div>
            <p className="text-xs text-muted-foreground">Today's walk-in patients</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Check-ins</CardTitle>
            <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendingCheckIns}</div>
            <p className="text-xs text-muted-foreground">Awaiting arrival</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Calls Today</CardTitle>
            <Phone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.callsToday}</div>
            <p className="text-xs text-muted-foreground">Handled calls</p>
          </CardContent>
        </Card>
      </div>

      {/* Row 2: Two Cards (2/3 and 1/3) */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming Appointments</CardTitle>
            <CardDescription>The next 5 upcoming appointments.</CardDescription>
          </CardHeader>
          <CardContent>
            {upcomingAppointments.length > 0 ? (
              <div className="space-y-4">
                {upcomingAppointments.map(appt => (
                    <div key={appt.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-4">
                            <Avatar>
                                <AvatarImage src={`https://i.pravatar.cc/150?u=${appt.patientId}`} />
                                <AvatarFallback>{appt.patientName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{appt.patientName}</p>
                                <p className="text-sm text-muted-foreground">{appt.service} with {appt.doctor}</p>
                            </div>
                        </div>
                         <div className="text-right">
                            <p className="font-medium flex items-center gap-2"><Clock className="h-4 w-4"/> {appt.time}</p>
                            <Badge variant={"secondary"} className="mt-1">{new Date(appt.date).toLocaleDateString()}</Badge>
                         </div>
                    </div>
                ))}
              </div>
            ) : (
                 <p className="text-muted-foreground text-center py-12">
                    No upcoming appointments.
                </p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Current Patients</CardTitle>
            <CardDescription>Patients currently in the clinic.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {currentPatients.length > 0 ? (
                currentPatients.map(patient => (
                    <div key={patient.id} className="flex items-center">
                        <Avatar className="h-9 w-9">
                           <AvatarImage src={`https://i.pravatar.cc/150?u=${patient.id}`} />
                           <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="ml-4 space-y-1">
                            <p className="text-sm font-medium leading-none">{patient.name}</p>
                            <p className="text-sm text-muted-foreground">{patient.email}</p>
                        </div>
                    </div>
                ))
            ) : (
                <p className="text-muted-foreground text-center py-12">
                    No patients checked-in.
                </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Two Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Pending Tasks</CardTitle>
            <CardDescription>Your to-do list for today.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-center py-12">No pending tasks.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Reviews Done</CardTitle>
            <CardDescription>Patient reviews collected today.</CardDescription>
          </CardHeader>
          <CardContent>
             <p className="text-muted-foreground text-center py-12">No reviews collected.</p>
          </CardContent>
        </Card>
      </div>


      {/* Row 4: Three Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Check-in Efficiency</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">95%</div>
            <p className="text-xs text-muted-foreground">On-time check-ins</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Call Resolution</CardTitle>
            <PhoneForwarded className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">88%</div>
            <p className="text-xs text-muted-foreground">First call resolution rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Patient Satisfaction</CardTitle>
            <Smile className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.7/5</div>
            <p className="text-xs text-muted-foreground">From post-visit surveys</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
