
"use client";

import { useState, useMemo } from "react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Calendar, DayContentProps } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import type { Appointment } from "@/lib/types";
import { cn } from "@/lib/utils";

interface MonthlyViewProps {
  appointments: Appointment[];
  onNewAppointment: () => void;
}

const statusColors: { [key: string]: string } = {
  Scheduled: "bg-blue-500",
  Completed: "bg-green-500",
  Cancelled: "bg-red-500",
  "Checked-in": "bg-purple-500",
};

export function MonthlyView({ appointments, onNewAppointment }: MonthlyViewProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const appointmentsByDate = useMemo(() => {
    return appointments.reduce((acc, appt) => {
      const date = format(new Date(appt.date), "yyyy-MM-dd");
      (acc[date] = acc[date] || []).push(appt);
      return acc;
    }, {} as Record<string, Appointment[]>);
  }, [appointments]);

  const DayContent = (props: DayContentProps) => {
    const { date, displayMonth } = props;
    if (!date) return <div />;
    
    const dateStr = format(date, "yyyy-MM-dd");
    const dayAppointments = appointmentsByDate[dateStr] || [];
    const isOutside = date.getMonth() !== displayMonth.getMonth();

    return (
      <div className={cn("h-full w-full", isOutside && "text-muted-foreground opacity-50")}>
        <div className="flex justify-between items-center w-full">
            <span className="text-sm">{format(date, "d")}</span>
             {dayAppointments.length > 0 && (
                <Badge variant="secondary" className="text-xs h-5">
                    {dayAppointments.length}
                </Badge>
            )}
        </div>
      </div>
    );
  };
  
  const handleDateClick = (date: Date) => {
      setSelectedDate(date);
  }

  const selectedDayAppointments = selectedDate ? appointmentsByDate[format(selectedDate, "yyyy-MM-dd")] || [] : [];

  return (
    <>
      <div className="rounded-lg border">
        <Calendar
          mode="single"
          onDayClick={handleDateClick}
          className="p-0 w-full"
          classNames={{
            months: "flex flex-col sm:flex-row",
            month: "space-y-4 p-3",
            caption_label: "text-lg font-medium",
            table: "w-full border-collapse",
            head_row: "flex justify-around mt-2",
            head_cell: "w-full text-muted-foreground rounded-md font-normal text-[0.8rem]",
            row: "flex w-full mt-2 justify-around",
            cell: "h-24 w-full text-center text-sm p-0 relative [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
            day: "h-full w-full p-1.5 font-normal aria-selected:opacity-100 flex flex-col items-start justify-start",
            day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
            day_today: "bg-accent text-accent-foreground",
            day_outside: "text-muted-foreground opacity-50",
          }}
          components={{
            DayContent: DayContent,
          }}
        />
      </div>

       <Dialog open={!!selectedDate} onOpenChange={() => setSelectedDate(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Appointments for {selectedDate ? format(selectedDate, "PPP") : ""}</DialogTitle>
            <DialogDescription>
              A list of all appointments scheduled for this day.
            </DialogDescription>
          </DialogHeader>
          <div className="max-h-[60vh] overflow-y-auto pr-4">
            {selectedDayAppointments.length > 0 ? (
                <ul className="space-y-4">
                    {selectedDayAppointments.map(appt => (
                         <li key={appt.id} className="p-4 rounded-lg flex items-center" style={{backgroundColor: statusColors[appt.status] + '20' /* add opacity */}}>
                            <div className="w-2 h-10 rounded-full mr-4" style={{backgroundColor: statusColors[appt.status]}}></div>
                            <div className="flex-1">
                                <p className="font-semibold">{appt.patientName} <span className="font-normal text-muted-foreground">for {appt.service}</span></p>
                                <p className="text-sm text-muted-foreground">{appt.time} with {appt.doctor}</p>
                            </div>
                            <Badge style={{backgroundColor: statusColors[appt.status]}} className="text-white">{appt.status}</Badge>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-center text-muted-foreground py-8">No appointments for this day.</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
    