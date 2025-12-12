
"use client";

import { useState, useMemo } from "react";
import { format, isSameMonth } from "date-fns";
import { Calendar, DayContentProps } from "@/components/ui/calendar";
import type { Appointment } from "@/lib/types";
import { cn } from "@/lib/utils";

interface MonthlyViewProps {
  appointments: Appointment[];
  onNewAppointment: () => void;
}

const statusColors: { [key: string]: { bg: string; text: string } } = {
  Scheduled: { bg: "bg-blue-100", text: "text-blue-800" },
  Completed: { bg: "bg-green-100", text: "text-green-800" },
  Cancelled: { bg: "bg-red-100", text: "text-red-800" },
  "No Show": { bg: "bg-yellow-100", text: "text-yellow-800" },
  "Checked-in": { bg: "bg-purple-100", text: "text-purple-800" },
};

const legendItems = [
  { status: "Completed", color: "bg-green-500" },
  { status: "Scheduled", color: "bg-blue-500" },
  { status: "Cancelled", color: "bg-red-500" },
  { status: "No Show", color: "bg-yellow-500" },
];

export function MonthlyView({ appointments }: MonthlyViewProps) {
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
    const dayAppointments = (appointmentsByDate[dateStr] || []).sort((a, b) => a.time.localeCompare(b.time));
    const isOutside = !isSameMonth(date, displayMonth);

    return (
      <div className={cn("h-full w-full p-1 border-t", isOutside && "text-muted-foreground/50")}>
        <div className="flex justify-start items-center w-full mb-1">
          <span className="text-xs font-medium">{format(date, "d")}</span>
        </div>
        <div className="space-y-1 overflow-hidden">
          {dayAppointments.slice(0, 2).map(appt => {
             const colors = statusColors[appt.status] || statusColors.Scheduled;
             return (
                <div key={appt.id} className={cn("p-1 rounded text-xs", colors.bg, colors.text)}>
                    <p className="font-semibold truncate">{appt.patientName}</p>
                    <p className="truncate">{appt.time}</p>
                </div>
             )
          })}
           {dayAppointments.length > 2 && (
            <p className="text-xs text-muted-foreground text-center">+ {dayAppointments.length - 2} more</p>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="rounded-lg border">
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
            cell: "h-28 w-full text-left text-sm p-0 relative focus-within:relative focus-within:z-20 border-l first:border-l-0",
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
       <div className="flex items-center justify-end space-x-4 mt-4 text-sm">
        {legendItems.map((item) => (
          <div key={item.status} className="flex items-center gap-2">
            <div className={cn("h-3 w-3 rounded-full", item.color)} />
            <span>{item.status}</span>
          </div>
        ))}
      </div>
    </>
  );
}
