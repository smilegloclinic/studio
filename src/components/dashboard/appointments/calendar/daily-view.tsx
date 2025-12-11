
"use client";

import { useMemo } from "react";
import { format, addDays, isSameDay } from "date-fns";
import type { Appointment } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

interface DailyViewProps {
  date: Date;
  setDate: (date: Date) => void;
  appointments: Appointment[];
  onNewAppointment: () => void;
  onEditAppointment: (appointment: Appointment) => void;
}

const statusColors: { [key:string]: string } = {
  Scheduled: "bg-blue-500",
  Completed: "bg-green-500",
  Cancelled: "bg-red-500",
  "Checked-in": "bg-purple-500",
};

export function DailyView({ date, setDate, appointments, onNewAppointment, onEditAppointment }: DailyViewProps) {
  
  const dayAppointments = useMemo(() => {
    return appointments
      .filter(appt => isSameDay(new Date(appt.date), date))
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [appointments, date]);

  const prevDay = () => setDate(addDays(date, -1));
  const nextDay = () => setDate(addDays(date, 1));

  const timeSlots = Array.from({ length: 12 }, (_, i) => `${(i + 8).toString().padStart(2, '0')}:00`);

  return (
    <div>
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" onClick={prevDay}>
                    <ChevronLeft className="h-4 w-4" />
                </Button>
                <h2 className="text-lg font-semibold">
                    {format(date, "PPPP")}
                </h2>
                <Button variant="outline" size="icon" onClick={nextDay}>
                    <ChevronRight className="h-4 w-4" />
                </Button>
            </div>
            <Button onClick={onNewAppointment}>New Appointment</Button>
        </div>
        <div className="border rounded-lg">
            <div className="grid grid-cols-[auto_1fr] text-sm">
                {timeSlots.map(time => (
                    <div key={time} className="grid grid-cols-[auto_1fr] border-b last:border-b-0">
                        <div className="p-4 border-r">
                            <span className="text-muted-foreground">{time}</span>
                        </div>
                        <div className="p-2 space-y-2">
                           {dayAppointments.filter(a => a.time.startsWith(time.split(':')[0])).map(appt => (
                             <div key={appt.id} className="p-3 rounded-lg flex items-start" style={{backgroundColor: statusColors[appt.status] + '20' }}>
                                 <div className="w-1 h-full rounded-full mr-3" style={{backgroundColor: statusColors[appt.status]}}></div>
                                 <div className="flex-1">
                                     <p className="font-semibold">{appt.patientName} <span className="font-normal text-muted-foreground">({appt.service})</span></p>
                                     <p className="text-xs text-muted-foreground">{appt.time} with {appt.doctor}</p>
                                     <Badge style={{backgroundColor: statusColors[appt.status]}} className="text-white mt-1">{appt.status}</Badge>
                                 </div>
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <Button variant="ghost" className="h-8 w-8 p-0">
                                        <span className="sr-only">Open menu</span>
                                        <MoreHorizontal className="h-4 w-4" />
                                      </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                      <DropdownMenuItem onClick={() => onEditAppointment(appt)}>Edit</DropdownMenuItem>
                                      <DropdownMenuItem>Check-in</DropdownMenuItem>
                                      <DropdownMenuItem className="text-destructive">Cancel</DropdownMenuItem>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                             </div>
                           ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
}
    