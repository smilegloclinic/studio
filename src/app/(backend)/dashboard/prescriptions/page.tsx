
"use client";

import { useState, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  FileText,
  Plus,
  Search,
  RefreshCw,
  FileDown,
  ClipboardList,
  CheckCircle,
  Clock,
  XCircle,
  MoreVertical,
  Eye,
  Printer,
  Trash2,
} from 'lucide-react';
import { prescriptions as allPrescriptions } from '@/lib/data';
import type { Prescription } from '@/lib/types';
import { format } from 'date-fns';
import { useAppContext } from '@/hooks/use-app-context';

export default function PrescriptionsPage() {
  const { clinic } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const clinicPrescriptions = useMemo(() => {
    return allPrescriptions.filter(p => p.clinicId === clinic?.id);
  }, [clinic]);

  const filteredPrescriptions = useMemo(() => {
    return clinicPrescriptions.filter(p => {
      const term = searchTerm.toLowerCase();
      const statusMatch = statusFilter === 'all' || p.status.toLowerCase() === statusFilter;
      const searchMatch = 
        p.patientName.toLowerCase().includes(term) ||
        p.doctor.toLowerCase().includes(term) ||
        p.medication.toLowerCase().includes(term);
      return statusMatch && searchMatch;
    });
  }, [searchTerm, statusFilter, clinicPrescriptions]);

  const stats = useMemo(() => ({
    total: clinicPrescriptions.length,
    filled: clinicPrescriptions.filter(p => p.status === 'Filled').length,
    pending: clinicPrescriptions.filter(p => p.status === 'Pending').length,
    expired: clinicPrescriptions.filter(p => new Date(p.expiryDate) < new Date()).length,
  }), [clinicPrescriptions]);
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Filled': return 'secondary';
      case 'Pending': return 'default';
      case 'Expired': return 'destructive';
      case 'Cancelled': return 'outline';
      default: return 'default';
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline flex items-center gap-2">
            <FileText />
            Prescriptions
          </h1>
          <p className="text-muted-foreground">
            Manage and track all patient prescriptions for {clinic?.name}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><FileDown className="mr-2 h-4 w-4" /> Export</Button>
          <Button><Plus className="mr-2 h-4 w-4" /> New Prescription</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Prescriptions</CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">All-time issued</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Filled</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.filled}</div>
             <p className="text-xs text-muted-foreground">Dispensed to patients</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Refills</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{stats.pending}</div>
            <p className="text-xs text-muted-foreground">Waiting for approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expired</CardTitle>
            <XCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.expired}</div>
            <p className="text-xs text-muted-foreground">Past expiry date</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by patient, doctor, or medication..."
                className="pl-10"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="All Statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="filled">Filled</SelectItem>
                  <SelectItem value="expired">Expired</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="ghost" onClick={() => {setSearchTerm(''); setStatusFilter('all')}}>Clear</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Prescription List</CardTitle>
          <CardDescription>A complete log of all issued prescriptions.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Prescription ID</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Medication</TableHead>
                <TableHead>Date Issued</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPrescriptions.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-mono text-xs">{p.id}</TableCell>
                  <TableCell className="font-medium">{p.patientName}</TableCell>
                  <TableCell>{p.doctor}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{p.medication}</p>
                      <p className="text-xs text-muted-foreground">{p.dosage}</p>
                    </div>
                  </TableCell>
                  <TableCell>{format(new Date(p.dateIssued), 'PPP')}</TableCell>
                  <TableCell>{format(new Date(p.expiryDate), 'PPP')}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadge(p.status)}>{p.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem><Eye className="mr-2 h-4 w-4" /> View Details</DropdownMenuItem>
                        <DropdownMenuItem><Printer className="mr-2 h-4 w-4" /> Print</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive"><Trash2 className="mr-2 h-4 w-4" /> Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
           {filteredPrescriptions.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                  <p>No prescriptions found for this clinic.</p>
              </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
