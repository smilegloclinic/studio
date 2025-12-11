
"use client";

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
  RefreshCw,
  Users,
  CheckCircle,
  ClipboardList,
  DollarSign,
  MoreHorizontal,
  Search,
  Calendar,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const odontogramData = [
  {
    patient: {
      name: "Autumn Bode",
      age: 20,
      avatar: "https://i.pravatar.cc/150?u=patient-5",
    },
    doctor: "Dr. Jana Mills",
    examDate: "2025-11-18T05:30:00.000Z",
    version: 3,
    status: "Active",
    progress: 0,
    treatments: {
      completed: 0,
      total: 2,
    },
  },
  {
    patient: {
      name: "Vaughn Huels-Stracke",
      age: 39,
      avatar: "https://i.pravatar.cc/150?u=patient-6",
    },
    doctor: "Dr. Annabell Luettgen",
    examDate: "2025-11-18T05:30:00.000Z",
    version: 2,
    status: "Active",
    progress: 0,
    treatments: {
      completed: 0,
      total: 1,
    },
  },
    {
    patient: {
      name: "Easton Hudson",
      age: 23,
      avatar: "https://i.pravatar.cc/150?u=patient-7",
    },
    doctor: "Dr. Annabell Luettgen",
    examDate: "2025-11-17T05:30:00.000Z",
    version: 2,
    status: "Active",
    progress: 0,
    treatments: {
      completed: 0,
      total: 2,
    },
  },
];

export default function OdontogramPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Odontograms
          </h1>
          <p className="text-muted-foreground">
            Manage dental charts and treatment plans.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh Stats
          </Button>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            New Odontogram
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">13</div>
            <p className="text-xs text-muted-foreground">
              with dental records
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">10%</div>
            <p className="text-xs text-muted-foreground">treatment completion</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Treatments
            </CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
            <p className="text-xs text-muted-foreground">in progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$13,950.63</div>
            <p className="text-xs text-muted-foreground">estimated value</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search by patient name..." className="pl-10" />
          </div>
          <Select>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="All Doctors" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="dr-jana-mills">Dr. Jana Mills</SelectItem>
              <SelectItem value="dr-annabell-luettgen">
                Dr. Annabell Luettgen
              </SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="w-full md:w-auto">
            <Calendar className="mr-2 h-4 w-4" />
            All Time
          </Button>
          <Select>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Newest First" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center space-x-2 pt-2">
            <Checkbox id="active-only" />
            <label
              htmlFor="active-only"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Active Only
            </label>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Dental Records</CardTitle>
          <CardDescription>
            View and manage patient dental charts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[250px]">Patient</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Examination Date / Time</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[150px]">Progress</TableHead>
                <TableHead>Treatments</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {odontogramData.map((record, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={record.patient.avatar} />
                        <AvatarFallback>
                          {record.patient.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{record.patient.name}</div>
                        <div className="text-xs text-muted-foreground">
                          Age: {record.patient.age}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{record.doctor}</TableCell>
                  <TableCell>
                    {new Date(record.examDate).toLocaleString()}
                  </TableCell>
                  <TableCell>v{record.version}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        record.status === "Active" ? "default" : "secondary"
                      }
                    >
                      {record.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Progress value={record.progress} className="w-full" />
                  </TableCell>
                  <TableCell className="text-center">
                    {record.treatments.completed} / {record.treatments.total}{" "}
                    <span className="text-muted-foreground text-xs">
                      treatments
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                        <Button variant="outline" size="sm">View</Button>
                        <Button variant="outline" size="sm">History</Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem>Archive</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                                Delete
                            </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
