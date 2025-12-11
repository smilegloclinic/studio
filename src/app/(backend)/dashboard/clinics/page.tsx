
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  PlusCircle,
  Search,
  Building,
  Activity,
  AlertCircle,
  Mail,
  Phone,
  Globe,
  MapPin,
  MoreHorizontal,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { clinics as initialClinics } from "@/lib/data";
import { EditClinicForm } from "@/components/dashboard/clinics/edit-clinic-form";
import { ViewClinicDetails } from "@/components/dashboard/clinics/view-clinic-details";
import type { ClinicDetails } from "@/lib/types";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


const initialClinicsData: ClinicDetails[] = initialClinics.map((clinic, index) => ({
    id: clinic.id,
    name: clinic.name,
    type: clinic.type,
    description: `${clinic.type} healthcare facility`,
    email: `contact@${clinic.name.toLowerCase().replace(/\s/g, '')}.com`,
    phone: `1-800-123-${1000 + index}`,
    website: `https://${clinic.name.toLowerCase().replace(/\s/g, '')}.com`,
    address: {
      street: '123 Health St',
      city: 'Lucknow',
      state: 'UP',
      zip: '226010',
      country: 'India'
    },
    currency: "INR",
    timezone: "Asia/Kolkata",
    language: "English",
    status: "Active",
    createdAt: "2024-01-01T10:00:00Z",
    workingHours: [
        { day: 'monday', open: '09:00', close: '17:00', isClosed: false },
        { day: 'tuesday', open: '09:00', close: '17:00', isClosed: false },
        { day: 'wednesday', open: '09:00', close: '17:00', isClosed: false },
        { day: 'thursday', open: '09:00', close: '17:00', isClosed: false },
        { day: 'friday', open: '09:00', close: '17:00', isClosed: false },
        { day: 'saturday', open: '10:00', close: '14:00', isClosed: false },
        { day: 'sunday', open: '00:00', close: '00:00', isClosed: true },
    ]
}));


export default function ClinicsPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isDeactivateAlertOpen, setIsDeactivateAlertOpen] = useState(false);
  const [selectedClinic, setSelectedClinic] = useState<ClinicDetails | undefined>(undefined);
  const [clinicsData, setClinicsData] = useState<ClinicDetails[]>(() => initialClinicsData);


  const totalClinics = clinicsData.length;
  const activeClinics = clinicsData.filter(c => c.status === "Active").length;
  const inactiveClinics = totalClinics - activeClinics;
  
  const handleEdit = (clinic: ClinicDetails) => {
    setSelectedClinic(clinic);
    setIsFormOpen(true);
  }

  const handleView = (clinic: ClinicDetails) => {
    setSelectedClinic(clinic);
    setIsViewOpen(true);
  }
  
  const handleAdd = () => {
    setSelectedClinic(undefined);
    setIsFormOpen(true);
  }

  const handleSaveClinic = (clinicData: ClinicDetails) => {
    if (selectedClinic && clinicData.id) { // We are editing
      setClinicsData(currentClinics => currentClinics.map(c => c.id === clinicData.id ? clinicData : c));
    } else { // We are adding
      const newClinic = { ...clinicData, id: `clinic-${Date.now()}`, createdAt: new Date().toISOString()};
      setClinicsData(currentClinics => [newClinic, ...currentClinics]);
    }
  }
  
  const handleDeactivateClick = (clinic: ClinicDetails) => {
    setSelectedClinic(clinic);
    setIsDeactivateAlertOpen(true);
  }
  
  const handleDeactivateConfirm = () => {
    if (selectedClinic) {
      setClinicsData(currentClinics =>
        currentClinics.map(c =>
          c.id === selectedClinic.id ? { ...c, status: c.status === "Active" ? "Inactive" : "Active" } : c
        )
      );
    }
    setIsDeactivateAlertOpen(false);
  };


  return (
    <>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">
              Clinics
            </h1>
            <p className="text-muted-foreground">
              Manage clinic locations and their settings
            </p>
          </div>
          <Button onClick={handleAdd}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Clinic
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Clinics</CardTitle>
              <Building className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalClinics}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Clinics</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeClinics}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Inactive Clinics</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{inactiveClinics}</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="pt-6">
              <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search clinics..." className="pl-10" />
              </div>
          </CardContent>
        </Card>


        <Card>
          <CardHeader>
            <CardTitle>Clinic Directory</CardTitle>
            <CardDescription>
              Complete list of clinic locations with their details and settings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[300px]">Clinic</TableHead>
                  <TableHead className="w-[300px]">Contact</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Settings</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clinicsData.map((clinic) => (
                  <TableRow key={clinic.id}>
                    <TableCell>
                      <div className="flex items-start gap-3">
                          <Building className="h-5 w-5 text-muted-foreground mt-1"/>
                          <div>
                              <p className="font-medium">{clinic.name}</p>
                              <p className="text-xs text-muted-foreground">{clinic.id} &bull; {clinic.description}</p>
                          </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs">
                              <Mail className="h-3 w-3" />
                              <span>{clinic.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                              <Phone className="h-3 w-3" />
                              <span>{clinic.phone}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                              <Globe className="h-3 w-3" />
                              <a href={clinic.website} target="_blank" rel="noreferrer" className="hover:underline">{clinic.website}</a>
                          </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5"/>
                          <span className="text-xs">{clinic.address.street}, {clinic.address.city}, {clinic.address.state} {clinic.address.zip}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs">
                      <p><strong>{clinic.currency}</strong></p>
                      <p className="text-muted-foreground">{clinic.timezone}</p>
                      <p className="text-muted-foreground">Lang: {clinic.language}</p>
                    </TableCell>
                    <TableCell>
                      <Badge variant={clinic.status === 'Active' ? 'default' : 'destructive'} className={clinic.status === 'Active' ? 'bg-green-100 text-green-800' : ''}>
                        {clinic.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs">{new Date(clinic.createdAt).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleView(clinic)}>View Details</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEdit(clinic)}>Edit</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDeactivateClick(clinic)} className="text-destructive">
                            {clinic.status === "Active" ? "Deactivate" : "Activate"}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <EditClinicForm 
        isOpen={isFormOpen} 
        setIsOpen={setIsFormOpen}
        clinic={selectedClinic}
        onSave={handleSaveClinic}
      />

      {selectedClinic && <ViewClinicDetails
        isOpen={isViewOpen}
        setIsOpen={setIsViewOpen}
        clinic={selectedClinic}
      />}
      
      <AlertDialog open={isDeactivateAlertOpen} onOpenChange={setIsDeactivateAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action will {selectedClinic?.status === "Active" ? "deactivate" : "activate"} the clinic.
              You can change this back at any time.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeactivateConfirm}>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
