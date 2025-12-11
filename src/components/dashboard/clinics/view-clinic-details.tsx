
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
import type { ClinicDetails } from "@/lib/types";
import { Globe, Mail, MapPin, Phone } from "lucide-react";

interface ViewClinicDetailsProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  clinic?: ClinicDetails;
}

export function ViewClinicDetails({ isOpen, setIsOpen, clinic }: ViewClinicDetailsProps) {
  if (!clinic) return null;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Clinic Details</DialogTitle>
          <DialogDescription>
            A read-only view of the clinic's information.
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-6 py-4 max-h-[70vh] overflow-y-auto pr-6">
          <div className="grid gap-1">
              <h2 className="text-2xl font-bold">{clinic.name}</h2>
              <p className="text-muted-foreground">{clinic.description}</p>
              <div className="flex items-center gap-2 mt-2">
                 <Badge variant={clinic.status === 'Active' ? 'default' : 'destructive'} className={clinic.status === 'Active' ? 'bg-green-100 text-green-800' : ''}>
                    {clinic.status}
                </Badge>
                <span className="text-xs text-muted-foreground">Created on {new Date(clinic.createdAt).toLocaleDateString()}</span>
              </div>
          </div>
          
          <Separator />

          <div>
            <h3 className="font-semibold mb-4">Contact Information</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <InfoItem icon={<Mail className="h-4 w-4" />} label="Email" value={clinic.email} />
              <InfoItem icon={<Phone className="h-4 w-4" />} label="Phone" value={clinic.phone} />
              <InfoItem icon={<Globe className="h-4 w-4" />} label="Website" value={<a href={clinic.website} target="_blank" rel="noreferrer" className="text-primary hover:underline">{clinic.website}</a>} />
              <InfoItem icon={<MapPin className="h-4 w-4" />} label="Address" value={`${clinic.address.street}, ${clinic.address.city}, ${clinic.address.state} ${clinic.address.zip}, ${clinic.address.country}`} />
            </div>
          </div>

          <Separator />
          
          <div>
            <h3 className="font-semibold mb-4">Clinic Settings</h3>
             <div className="grid sm:grid-cols-3 gap-4">
              <InfoItem label="Timezone" value={clinic.timezone} />
              <InfoItem label="Currency" value={clinic.currency} />
              <InfoItem label="Language" value={clinic.language} />
            </div>
          </div>
          
           <Separator />

          <div>
            <h3 className="font-semibold mb-4">Working Hours</h3>
            <div className="space-y-2">
                {clinic.workingHours.map(wh => (
                    <div key={wh.day} className="flex justify-between items-center p-2 rounded-md bg-muted/50">
                        <span className="capitalize font-medium">{wh.day}</span>
                        {wh.isClosed ? (
                            <Badge variant="outline">Closed</Badge>
                        ) : (
                            <span className="text-sm">{wh.open} - {wh.close}</span>
                        )}
                    </div>
                ))}
            </div>
          </div>

        </div>

        <DialogFooter>
          <Button onClick={() => setIsOpen(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const InfoItem = ({ label, value, icon }: { label: string, value: React.ReactNode, icon?: React.ReactNode }) => (
    <div className="flex items-start gap-3">
        {icon && <div className="text-muted-foreground mt-1">{icon}</div>}
        <div className="grid gap-0.5">
            <p className="font-medium text-sm">{label}</p>
            <div className="text-muted-foreground text-sm">{value}</div>
        </div>
    </div>
)
