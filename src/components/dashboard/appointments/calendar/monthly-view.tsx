
"use client";

import { useState, useMemo } from "react";
import { format, isSameMonth } from "date-fns";
import { Calendar, DayContentProps } from "@/components/ui/calendar";
import type { Appointment } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, CheckCircle, XCircle } from "lucide-react";

interface MonthlyViewProps {
  appointments: Appointment[];
  onNewAppointment: () => void;
}

const legendItems = [
  { status: "Total", color: "bg-blue-500", icon: <CalendarIcon className="h-3 w-3 text-white" /> },
  { status: "Scheduled", color: "bg-green-500", icon: <CheckCircle className="h-3 w-3 text-white" /> },
  { status: "Cancelled", color: "bg-red-500", icon: <XCircle className="h-3 w-3 text-white" /> },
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
    const dayAppointments = (appointmentsByDate[dateStr] || []);
    const isOutside = !isSameMonth(date, displayMonth);

    const stats = {
        total: dayAppointments.length,
        scheduled: dayAppointments.filter(a => a.status === 'Scheduled' || a.status === 'Checked-in').length,
        completed: dayAppointments.filter(a => a.status === 'Completed').length,
        cancelled: dayAppointments.filter(a => a.status === 'Cancelled' || a.status === 'No Show').length,
    }

    return (
      <div className={cn("h-full w-full p-1 border", isOutside && "text-muted-foreground/50")}>
        <div className="flex justify-start items-center w-full mb-1">
          <span className="text-xs font-medium">{format(date, "d")}</span>
        </div>
        {stats.total > 0 && (
            <div className="space-y-1">
                <div className="flex items-center gap-1">
                    <div className="bg-blue-500 rounded-full p-0.5"><CalendarIcon className="h-3 w-3 text-white"/></div>
                    <span className="text-xs">{stats.total} Total</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="bg-green-500 rounded-full p-0.5"><CheckCircle className="h-3 w-3 text-white"/></div>
                    <span className="text-xs">{stats.scheduled + stats.completed} Confirmed</span>
                </div>
                <div className="flex items-center gap-1">
                     <div className="bg-red-500 rounded-full p-0.5"><XCircle className="h-3 w-3 text-white"/></div>
                    <span className="text-xs">{stats.cancelled} Cancelled</span>
                </div>
            </div>
        )}
      </div>
    );
  };

  return (
    <>
      <div className="border">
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
       <div className="flex items-center justify-end space-x-4 mt-4 text-sm">
        {legendItems.map((item) => (
          <div key={item.status} className="flex items-center gap-2">
            <div className={cn("h-4 w-4 rounded-full flex items-center justify-center", item.color)}>{item.icon}</div>
            <span>{item.status}</span>
          </div>
        ))}
      </div>
    </>
  );
}
