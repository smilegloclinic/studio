
"use client";

import {
  MoreHorizontal,
  PlusCircle,
  Search,
  ArrowUp,
  TrendingUp,
  UserPlus,
  Smile,
  Users,
  Loader2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppContext } from "@/hooks/use-app-context";
import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { format } from "date-fns";
import type { Patient, Appointment } from "@/lib/types";
import { AddPatientForm } from "@/components/dashboard/patients/add-patient-form";
import { useToast } from "@/hooks/use-toast";
import { appointments } from "@/lib/data";

export default function PatientsPage() {
  const { role, clinic } = useAppContext();
  const { toast } = useToast();
  const canEdit = role === "Admin" || role === "Receptionist";
  
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [genderFilter, setGenderFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddPatientModalOpen, setIsAddPatientModalOpen] = useState(false);
  const patientsPerPage = 10;
  
  const fetchPatients = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/patients');
      const result = await response.json();
      if (result.success) {
        setPatients(result.data);
      } else {
        toast({ title: "Error", description: "Failed to fetch patients.", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "An error occurred while fetching patients.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    fetchPatients();
  }, []);

  const clinicPatientIds = useMemo(() => {
    const ids = new Set<string>();
    appointments.forEach(appt => {
      if (appt.clinicId === clinic?.id) {
        ids.add(appt.patientId);
      }
    });
    return ids;
  }, [clinic]);

  const filteredPatients = useMemo(() => {
    let clinicPatients = patients.filter(p => clinicPatientIds.has(p.id));

    if (genderFilter !== "all") {
      clinicPatients = clinicPatients.filter(p => p.gender === genderFilter);
    }

    if (searchTerm) {
      const lowercasedSearch = searchTerm.toLowerCase();
      clinicPatients = clinicPatients.filter(p => 
        p.name.toLowerCase().includes(lowercasedSearch) ||
        p.email.toLowerCase().includes(lowercasedSearch) ||
        p.phone.toLowerCase().includes(lowercasedSearch)
      );
    }

    return clinicPatients;
  }, [patients, searchTerm, genderFilter, clinicPatientIds]);
  
  const totalPatients = filteredPatients.length;
  const totalPages = Math.ceil(totalPatients / patientsPerPage);

  const currentPatients = useMemo(() => {
      const indexOfLastPatient = currentPage * patientsPerPage;
      const indexOfFirstPatient = indexOfLastPatient - patientsPerPage;
      return filteredPatients.slice(indexOfFirstPatient, indexOfLastPatient);
  }, [filteredPatients, currentPage, patientsPerPage]);
  
  const handleFilterChange = () => {
    setCurrentPage(1);
  }
  
  const handleGenderChange = (value: string) => {
    setGenderFilter(value);
    handleFilterChange();
  }
  
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    handleFilterChange();
  }

  const handleSavePatient = async (patientData: Omit<Patient, 'id'>) => {
    try {
        const response = await fetch('/api/patients', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(patientData),
        });

        const result = await response.json();

        if (result.success) {
            toast({
                title: "Patient Added",
                description: `${result.data.name} has been successfully added.`,
            });
            fetchPatients();
            setIsAddPatientModalOpen(false);
        } else {
            toast({ title: "Error", description: `Failed to add patient: ${result.error}`, variant: "destructive" });
        }
    } catch (error) {
        toast({ title: "Error", description: "An error occurred while adding the patient.", variant: "destructive" });
    }
  };

  const getAge = (dob: string) => {
    if (!dob) return 'N/A';
    return new Date().getFullYear() - new Date(dob).getFullYear();
  }

  return (
    <>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">
              Patients
            </h1>
            <p className="text-muted-foreground">
              Manage patient records and information for {clinic?.name}
            </p>
          </div>
          {canEdit && (
            <Button onClick={() => setIsAddPatientModalOpen(true)}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Patient
            </Button>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Patients
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalPatients}</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <ArrowUp className="h-3 w-3 mr-1 text-green-500" />
                in this clinic
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">New This Month</CardTitle>
              <UserPlus className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <ArrowUp className="h-3 w-3 mr-1 text-green-500" />
                +8% vs last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Patients</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{filteredPatients.filter(p => p.status === 'active').length}</div>
              <p className="text-xs text-muted-foreground">
                Currently in treatment
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Age</CardTitle>
              <Smile className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">45</div>
              <p className="text-xs text-muted-foreground">
                Average patient age
              </p>
            </CardContent>
          </Card>
        </div>
        
        <Card>
          <CardHeader>
              <CardTitle>Search & Filter</CardTitle>
              <div className="mt-4 flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input 
                        placeholder="Search patients by name, email, or phone..." 
                        className="pl-10" 
                        value={searchTerm}
                        onChange={handleSearchChange}
                      />
                  </div>
                  <Select value={genderFilter} onValueChange={handleGenderChange}>
                      <SelectTrigger className="w-full md:w-[180px]">
                          <SelectValue placeholder="All Genders" />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="all">All Genders</SelectItem>
                          <SelectItem value="Male">Male</SelectItem>
                          <SelectItem value="Female">Female</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                  </Select>
              </div>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Patient Records</CardTitle>
            <CardDescription>
              A list of all patients in your clinic with their details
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
                  <TableHead>Patient</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Age</TableHead>
                  <TableHead>Blood Group</TableHead>
                  <TableHead>Last Visit</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentPatients.map((patient) => (
                  <TableRow key={patient.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={`https://i.pravatar.cc/150?u=${patient.id}`} />
                          <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <Link href={`/dashboard/patients/${patient.id}`} className="font-medium hover:underline">{patient.name}</Link>
                          <div className="text-xs text-muted-foreground">
                          {patient.gender}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                          <span className="text-sm">{patient.email}</span>
                          <span className="text-muted-foreground text-xs">{patient.phone}</span>
                      </div>
                    </TableCell>
                    <TableCell>{getAge(patient.dob)} years</TableCell>
                    <TableCell>{patient.bloodGroup || 'N/A'}</TableCell>
                    <TableCell>{patient.treatmentNotes && patient.treatmentNotes.length > 0 ? format(new Date(patient.treatmentNotes[patient.treatmentNotes.length - 1].date), "PPP") : 'Never'}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/patients/${patient.id}`}>View Details</Link>
                          </DropdownMenuItem>
                          {role === 'Doctor' && <DropdownMenuItem>View EMR</DropdownMenuItem>}
                          {canEdit && <DropdownMenuItem>Edit Patient</DropdownMenuItem>}
                          {role === 'Admin' && <DropdownMenuItem className="text-destructive">Delete Patient</DropdownMenuItem>}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            )}
            {totalPatients === 0 && !isLoading && (
                  <div className="text-center py-12 text-muted-foreground">
                      No patients found for the current filters.
                  </div>
              )}
          </CardContent>
          <CardContent className="flex items-center justify-between">
              <div className="text-xs text-muted-foreground">
                  Showing {Math.min((currentPage - 1) * patientsPerPage + 1, totalPatients)} to {Math.min(currentPage * patientsPerPage, totalPatients)} of {totalPatients} patients
              </div>
              <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>
                      Previous
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>
                      Next
                  </Button>
              </div>
          </CardContent>
        </Card>
      </div>

      <AddPatientForm 
        isOpen={isAddPatientModalOpen} 
        setIsOpen={setIsAddPatientModalOpen}
        onSave={handleSavePatient}
      />
    </>
  );
}
