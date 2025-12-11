
"use client";

import { useMemo } from "react";
import { format, startOfWeek, addDays, eachDayOfInterval, isSameDay } from "date-fns";
import type { Appointment } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface WeeklyViewProps {
  date: Date;
  setDate: (date: Date) => void;
  appointments: Appointment[];
  onNewAppointment: () => void;
}

const statusColors: { [key: string]: string } = {
  Scheduled: "bg-blue-500",
  Completed: "bg-green-500",
  Cancelled: "bg-red-500",
  "Checked-in": "bg-purple-500",
};

export function WeeklyView({ date, setDate, appointments, onNewAppointment }: WeeklyViewProps) {
  const weekStart = startOfWeek(date);
  const weekDays = eachDayOfInterval({ start: weekStart, end: addDays(weekStart, 6) });

  const appointmentsByDate = useMemo(() => {
    return appointments.reduce((acc, appt) => {
      const apptDate = format(new Date(appt.date), "yyyy-MM-dd");
      (acc[apptDate] = acc[apptDate] || []).push(appt);
      return acc;
    }, {} as Record<string, Appointment[]>);
  }, [appointments]);

  const prevWeek = () => setDate(addDays(date, -7));
  const nextWeek = () => setDate(addDays(date, 7));

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <Button variant="outline" size="icon" onClick={prevWeek}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <h2 className="text-lg font-semibold">
          {format(weekStart, "MMMM d")} - {format(addDays(weekStart, 6), "MMMM d, yyyy")}
        </h2>
        <Button variant="outline" size="icon" onClick={nextWeek}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-7 border-t border-l">
        {weekDays.map((day) => (
          <div key={day.toString()} className="border-b border-r p-2">
            <h3 className={`font-semibold text-center ${isSameDay(day, new Date()) ? 'text-primary' : ''}`}>
              {format(day, "EEE")}
            </h3>
            <p className={`text-center text-sm mb-2 ${isSameDay(day, new Date()) ? 'text-primary' : 'text-muted-foreground'}`}>
                {format(day, "d")}
            </p>
            <div className="space-y-2">
              {(appointmentsByDate[format(day, "yyyy-MM-dd")] || []).map((appt) => (
                <div key={appt.id} className="p-2 rounded-lg text-xs" style={{backgroundColor: statusColors[appt.status] + '20' }}>
                  <p className="font-semibold truncate">{appt.patientName}</p>
                  <p className="text-muted-foreground truncate">{appt.time}</p>
                  <Badge style={{backgroundColor: statusColors[appt.status]}} className="text-white mt-1 text-[10px]">{appt.status}</Badge>
                </div>
              ))}
              <Button variant="ghost" size="sm" className="w-full mt-2" onClick={onNewAppointment}>
                + Add
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
    