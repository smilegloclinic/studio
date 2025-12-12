
"use client";

import { useState, useEffect } from "react";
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
  Loader2,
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
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";


export default function ClinicsPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isDeactivateAlertOpen, setIsDeactivateAlertOpen] = useState(false);
  const [selectedClinic, setSelectedClinic] = useState<ClinicDetails | undefined>(undefined);
  const [clinicsData, setClinicsData] = useState<ClinicDetails[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchClinics();
  }, []);

  const fetchClinics = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/clinics');
      const result = await response.json();
      if (result.success) {
        setClinicsData(result.data);
      } else {
        toast({ title: "Error", description: "Failed to fetch clinics.", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "An error occurred while fetching clinics.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };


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

  const handleSaveClinic = async (clinicData: ClinicDetails) => {
    const isEditing = !!clinicData._id;

    try {
        let response;
        if (isEditing) {
            response = await fetch(`/api/clinics/${clinicData.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(clinicData),
            });
        } else {
            response = await fetch('/api/clinics', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...clinicData, createdAt: new Date().toISOString() }),
            });
        }

        const result = await response.json();

        if (result.success) {
            toast({
                title: isEditing ? "Clinic Updated" : "Clinic Added",
                description: `The clinic information has been ${isEditing ? 'updated' : 'created'} successfully.`,
            });
            fetchClinics(); // Refetch to show the latest data
        } else {
            toast({ title: "Error", description: `Failed to save clinic: ${result.error}`, variant: "destructive" });
        }
    } catch (error) {
        toast({ title: "Error", description: "An error occurred while saving the clinic.", variant: "destructive" });
    }
  }
  
  const handleDeactivateClick = (clinic: ClinicDetails) => {
    setSelectedClinic(clinic);
    setIsDeactivateAlertOpen(true);
  }
  
  const handleDeactivateConfirm = async () => {
    if (selectedClinic) {
      const newStatus = selectedClinic.status === "Active" ? "Inactive" : "Active";
      try {
        const response = await fetch(`/api/clinics/${selectedClinic.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...selectedClinic, status: newStatus }),
        });
        const result = await response.json();
        if (result.success) {
          toast({ title: "Status Updated", description: `Clinic has been ${newStatus.toLowerCase()}.` });
          fetchClinics();
        } else {
          toast({ title: "Error", description: `Failed to update status: ${result.error}`, variant: "destructive" });
        }
      } catch (error) {
        toast({ title: "Error", description: "An error occurred while updating status.", variant: "destructive" });
      }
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
            {isLoading ? (
                 <div className="flex justify-center items-center h-64">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
            ) : (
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
            )}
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
