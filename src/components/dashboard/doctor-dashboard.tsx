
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
  CheckCircle,
  ClipboardList,
  FileText,
  Clock,
  Star,
  BarChart,
  Activity,
} from "lucide-react";
import { appointments, patients } from "@/lib/data";
import { useMemo } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "../ui/badge";

export function DoctorDashboard() {
  const { user, clinic } = useAppContext();

  const today = new Date().toISOString().split("T")[0];

  const doctorAppointments = useMemo(
    () =>
      appointments.filter(
        (a) => a.doctor === user.name && a.clinicId === clinic?.id
      ),
    [user, clinic]
  );

  const todaysAppointments = doctorAppointments.filter((a) => a.date === today);

  const stats = {
    todaysPatients: todaysAppointments.length,
    completed: doctorAppointments.filter((a) => a.status === "Completed")
      .length,
    pending: doctorAppointments.filter((a) => a.status === "Scheduled")
      .length,
    prescriptions: 12, // Dummy data
  };

  const recentPatientIds = [
    ...new Set(
      doctorAppointments
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .map((a) => a.patientId)
    ),
  ].slice(0, 5);
  
  const recentPatients = patients.filter(p => recentPatientIds.includes(p.id));

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Doctor Dashboard
        </h1>
        <p className="text-muted-foreground">
          A summary of your activities for {clinic?.name}.
        </p>
      </div>

      {/* Row 1: Four Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Patients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.todaysPatients}</div>
            <p className="text-xs text-muted-foreground">Scheduled for today</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.completed}</div>
            <p className="text-xs text-muted-foreground">Total this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pending}</div>
            <p className="text-xs text-muted-foreground">Upcoming appointments</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Prescriptions</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.prescriptions}</div>
            <p className="text-xs text-muted-foreground">Issued this month</p>
          </CardContent>
        </Card>
      </div>

      {/* Row 2: Two Cards (2/3 and 1/3) */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
            <CardDescription>Your appointments for today.</CardDescription>
          </CardHeader>
          <CardContent>
            {todaysAppointments.length > 0 ? (
              <div className="space-y-4">
                {todaysAppointments.map(appt => (
                    <div key={appt.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-4">
                            <Avatar>
                                <AvatarImage src={`https://i.pravatar.cc/150?u=${appt.patientId}`} />
                                <AvatarFallback>{appt.patientName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{appt.patientName}</p>
                                <p className="text-sm text-muted-foreground">{appt.service}</p>
                            </div>
                        </div>
                         <div className="text-right">
                            <p className="font-medium flex items-center gap-2"><Clock className="h-4 w-4"/> {appt.time}</p>
                            <Badge variant={appt.status === "Scheduled" ? "default" : "secondary"} className="mt-1">{appt.status}</Badge>
                         </div>
                    </div>
                ))}
              </div>
            ) : (
                 <p className="text-muted-foreground text-center py-12">
                    No appointments scheduled for today.
                </p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Patients</CardTitle>
            <CardDescription>Patients you've seen recently.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentPatients.length > 0 ? (
                recentPatients.map(patient => (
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
                    No recent patients found.
                </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Three Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Patient Satisfaction</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.8 / 5</div>
            <p className="text-xs text-muted-foreground">Based on recent feedback</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Consultation</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18 min</div>
            <p className="text-xs text-muted-foreground">Average time per patient</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Efficiency Score</CardTitle>
            <BarChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">On-time appointment rate</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
