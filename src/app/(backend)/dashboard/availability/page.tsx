
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppContext } from "@/hooks/use-app-context";
import { useToast } from "@/hooks/use-toast";
import { Save } from "lucide-react";

const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function AvailabilityPage() {
  const { availableClinics, user } = useAppContext();
  const { toast } = useToast();
  const [selectedClinic, setSelectedClinic] = useState(availableClinics[0]?.id);

  const handleSave = () => {
    toast({
      title: "Availability Saved",
      description: `Your schedule for ${
        availableClinics.find((c) => c.id === selectedClinic)?.name
      } has been updated.`,
    });
  };

  if (user.role !== "Doctor") {
     return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Access Denied</h1>
          <p className="text-muted-foreground">Only doctors can manage availability.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          My Availability
        </h1>
        <p className="text-muted-foreground">
          Set your available hours for each clinic branch.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Select Clinic</CardTitle>
          <CardDescription>
            Choose a clinic to view or update your schedule.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Select value={selectedClinic} onValueChange={setSelectedClinic}>
            <SelectTrigger className="w-full md:w-1/3">
              <SelectValue placeholder="Select a clinic" />
            </SelectTrigger>
            <SelectContent>
              {availableClinics.map((clinic) => (
                <SelectItem key={clinic.id} value={clinic.id}>
                  {clinic.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Weekly Schedule</CardTitle>
          <CardDescription>
            Check the days you are available and set the start and end times.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {daysOfWeek.map((day) => (
            <div
              key={day}
              className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 border rounded-lg"
            >
              <div className="flex items-center gap-4 mb-4 md:mb-0">
                <Checkbox id={`check-${day}`} />
                <Label htmlFor={`check-${day}`} className="text-lg font-medium">
                  {day}
                </Label>
              </div>
              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="grid w-full gap-2">
                  <Label htmlFor={`start-${day}`}>Start Time</Label>
                  <Input id={`start-${day}`} type="time" defaultValue="09:00" />
                </div>
                <div className="grid w-full gap-2">
                  <Label htmlFor={`end-${day}`}>End Time</Label>
                  <Input id={`end-${day}`} type="time" defaultValue="17:00" />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
      
      <div className="flex justify-end">
        <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save Changes
        </Button>
      </div>
    </div>
  );
}
