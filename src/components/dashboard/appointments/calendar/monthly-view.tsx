
"use client";

import { useState, useMemo } from "react";
import { format, isSameMonth, isSameDay } from "date-fns";
import { Calendar, DayContentProps } from "@/components/ui/calendar";
import type { Appointment } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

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
  const [currentMonth, setCurrentMonth] = useState(new Date());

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
    const dayAppointments = (appointmentsByDate[dateStr] || []).sort((a,b) => a.time.localeCompare(b.time));
    const isOutside = !isSameMonth(date, displayMonth);

    return (
      <div className={cn("h-full w-full p-1 border", isOutside && "text-muted-foreground/50")}>
        <div className="flex justify-between items-center w-full mb-1">
          <span className={cn("text-xs font-medium", isSameDay(date, new Date()) && "font-bold text-primary")}>{format(date, "d")}</span>
           {dayAppointments.length > 0 && <Badge variant="secondary" className="text-xs h-5 px-1.5">{dayAppointments.length}</Badge>}
        </div>
        <div className="space-y-1">
            {dayAppointments.map(appt => (
                <div key={appt.id} className="p-1 rounded-sm text-white text-[10px] truncate" style={{ backgroundColor: statusColors[appt.status]}}>
                   {appt.time} - {appt.patientName}
                </div>
            ))}
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="border rounded-lg overflow-hidden">
        <Calendar
          month={currentMonth}
          onMonthChange={setCurrentMonth}
          className="p-0 w-full"
          classNames={{
            months: "flex flex-col sm:flex-row",
            month: "space-y-4 p-3",
            caption_label: "text-lg font-medium",
            table: "w-full border-collapse",
            head_row: "flex justify-around mt-2",
            head_cell: "w-full text-muted-foreground rounded-md font-normal text-[0.8rem]",
            row: "flex w-full mt-2 justify-around",
            cell: "h-28 w-full text-left text-sm p-0 relative focus-within:relative focus-within:z-20",
            day: "h-full w-full font-normal aria-selected:opacity-100",
            day_selected: "bg-primary/10 text-primary-foreground",
            day_today: "bg-accent text-accent-foreground",
            day_outside: "text-muted-foreground opacity-50",
          }}
          components={{
            DayContent: DayContent,
          }}
        />
      </div>
    </>
  );
}
