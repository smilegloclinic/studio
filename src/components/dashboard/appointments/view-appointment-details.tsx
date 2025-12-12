
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Appointment } from "@/lib/types";
import { Calendar, Clock, Download, DollarSign, User, Stethoscope } from "lucide-react";
import { format } from "date-fns";

interface ViewAppointmentDetailsProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  appointment: Appointment;
}

export function ViewAppointmentDetails({ isOpen, setIsOpen, appointment }: ViewAppointmentDetailsProps) {
  if (!appointment) return null;
  
  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "Scheduled": return "default";
      case "Completed": return "secondary";
      case "Cancelled": return "destructive";
      case "Checked-in": return "outline";
      default: return "default";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Appointment Details</DialogTitle>
          <DialogDescription>
            Complete information for the appointment.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-6">
            <div className="p-4 rounded-lg bg-muted/50">
                <InfoItem icon={<User className="h-4 w-4" />} label="Patient" value={appointment.patientName} />
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
                <InfoItem icon={<Stethoscope className="h-4 w-4" />} label="Doctor" value={appointment.doctor} />
            </div>

             <Separator />

            <div className="grid grid-cols-2 gap-4">
                <InfoItem icon={<Calendar className="h-4 w-4" />} label="Date" value={format(new Date(appointment.date), "PPP")} />
                <InfoItem icon={<Clock className="h-4 w-4" />} label="Time" value={appointment.time} />
            </div>
            
            <InfoItem icon={<DollarSign className="h-4 w-4" />} label="Service" value={appointment.service} />
            
            <div>
                <p className="font-medium text-sm mb-2">Status</p>
                <Badge variant={getStatusBadgeVariant(appointment.status)}>{appointment.status}</Badge>
            </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={() => setIsOpen(false)}>Close</Button>
          <Button>
              <Download className="mr-2 h-4 w-4" />
              Download Slip
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const InfoItem = ({ label, value, icon }: { label: string, value: React.ReactNode, icon?: React.ReactNode }) => (
    <div className="flex items-start gap-3">
        {icon && <div className="text-muted-foreground mt-1">{icon}</div>}
        <div className="grid gap-0.5">
            <p className="font-medium text-sm text-muted-foreground">{label}</p>
            <div className="text-base font-semibold">{value}</div>
        </div>
    </div>
)
