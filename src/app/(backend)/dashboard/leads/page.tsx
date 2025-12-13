
"use client";

import { useState, useMemo, useEffect } from "react";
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
    Search, 
    MoreVertical, 
    TrendingUp, 
    Users, 
    UserPlus, 
    CheckCircle,
    Eye,
    Edit,
    UserX,
    Trash2,
    Loader2
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAppContext } from "@/hooks/use-app-context";
import type { Lead } from "@/lib/types";
import { LeadForm } from "@/components/dashboard/leads/lead-form";
import { DeleteLeadAlert } from "@/components/dashboard/leads/delete-lead-alert";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function LeadsPage() {
  const { clinic } = useAppContext();
  const { toast } = useToast();

  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("all");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | undefined>(undefined);
  
  const fetchLeads = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/leads');
      const result = await response.json();
      if (result.success) {
        // Filter leads by current clinic on the client-side
        const clinicLeads = result.data.filter((l: Lead) => l.clinicId === clinic?.id);
        setLeads(clinicLeads);
      } else {
        toast({ title: "Error", description: "Failed to fetch leads.", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "An error occurred while fetching leads.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (clinic?.id) {
        fetchLeads();
    }
  }, [clinic?.id]);


  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const lowercasedSearch = searchTerm.toLowerCase();
      const searchMatch =
        lead.name.toLowerCase().includes(lowercasedSearch) ||
        lead.email.toLowerCase().includes(lowercasedSearch) ||
        lead.phone.toLowerCase().includes(lowercasedSearch);
      const statusMatch = statusFilter === "all" || lead.status === statusFilter;
      const sourceMatch = sourceFilter === "all" || lead.source === sourceFilter;
      return searchMatch && statusMatch && sourceMatch;
    });
  }, [leads, searchTerm, statusFilter, sourceFilter]);

  const stats = useMemo(() => {
    const total = leads.length;
    const newLeads = leads.filter(l => l.status === "New").length;
    const converted = leads.filter(l => l.status === "Converted").length;
    const conversionRate = total > 0 ? (converted / total) * 100 : 0;
    return { total, newLeads, converted, conversionRate: conversionRate.toFixed(0) };
  }, [leads]);

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
        case "Converted": return "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300";
        case "Contacted": return "bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-300";
        case "Lost": return "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300";
        case "New": return "bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300";
        default: return "bg-muted text-muted-foreground";
    }
  };

  const handleAddLead = () => {
    setSelectedLead(undefined);
    setIsFormOpen(true);
  };
  
  const handleEditLead = (lead: Lead) => {
    setSelectedLead(lead);
    setIsFormOpen(true);
  };
  
  const handleMarkAsLost = async (lead: Lead) => {
     try {
      const response = await fetch(`/api/leads/${lead.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...lead, status: 'Lost' }),
      });
      const result = await response.json();
      if (result.success) {
        toast({ title: "Lead Updated", description: "Lead has been marked as lost." });
        fetchLeads();
      } else {
        toast({ title: "Error", description: `Failed to update lead: ${result.error}`, variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "An error occurred while updating the lead.", variant: "destructive" });
    }
  }

  const handleDeleteClick = (lead: Lead) => {
    setSelectedLead(lead);
    setIsAlertOpen(true);
  };
  
  const handleDeleteConfirm = async () => {
    if (selectedLead) {
      try {
        const response = await fetch(`/api/leads/${selectedLead.id}`, { method: 'DELETE' });
        const result = await response.json();
        if (result.success) {
          toast({ title: "Lead Deleted", description: `${selectedLead.name} has been removed from the leads list.`});
          fetchLeads();
        } else {
          toast({ title: "Error", description: `Failed to delete lead: ${result.error}`, variant: "destructive" });
        }
      } catch (error) {
        toast({ title: "Error", description: "An error occurred while deleting the lead.", variant: "destructive" });
      }
    }
    setIsAlertOpen(false);
    setSelectedLead(undefined);
  };

  const handleSaveLead = async (leadData: Omit<Lead, 'id' | 'clinicId' | 'createdDate'> & { id?: string }) => {
    const isEditing = !!leadData.id;
    const endpoint = isEditing ? `/api/leads/${leadData.id}` : '/api/leads';
    const method = isEditing ? 'PUT' : 'POST';

    const payload = isEditing ? leadData : {
      ...leadData,
      clinicId: clinic!.id,
      createdDate: new Date().toISOString(),
    };

    try {
      const response = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (result.success) {
        toast({ title: isEditing ? "Lead Updated" : "Lead Added", description: `Lead information has been saved successfully.`});
        fetchLeads();
      } else {
        toast({ title: "Error", description: `Failed to save lead: ${result.error}`, variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "An error occurred while saving the lead.", variant: "destructive" });
    } finally {
        setIsFormOpen(false);
    }
  };


  return (
    <>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">
              Leads & CRM
            </h1>
            <p className="text-muted-foreground">
              Manage potential patients and track conversions for {clinic?.name}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={fetchLeads} disabled={isLoading}><RefreshCw className={cn("mr-2 h-4 w-4", isLoading && "animate-spin")} /> Refresh</Button>
            <Button onClick={handleAddLead}><PlusCircle className="mr-2 h-4 w-4" /> Add Lead</Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground">All potential patients</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">New Leads</CardTitle>
              <UserPlus className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.newLeads}</div>
              <p className="text-xs text-muted-foreground">Awaiting contact</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Converted</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.converted}</div>
              <p className="text-xs text-muted-foreground">Now patients</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.conversionRate}%</div>
              <p className="text-xs text-muted-foreground">Success rate</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search leads by name, email, or phone..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex gap-4 w-full md:w-auto">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="All Statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="New">New</SelectItem>
                    <SelectItem value="Contacted">Contacted</SelectItem>
                    <SelectItem value="Converted">Converted</SelectItem>
                    <SelectItem value="Lost">Lost</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={sourceFilter} onValueChange={setSourceFilter}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="All Sources" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Sources</SelectItem>
                    <SelectItem value="Social">Social</SelectItem>
                    <SelectItem value="Advertisement">Advertisement</SelectItem>
                    <SelectItem value="Walk-in">Walk-in</SelectItem>
                    <SelectItem value="Referral">Referral</SelectItem>
                    <SelectItem value="Website">Website</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Lead Management ({filteredLeads.length})</CardTitle>
            <CardDescription>
              Track and manage potential patients through the conversion funnel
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
                  <TableHead>Lead Details</TableHead>
                  <TableHead>Contact Info</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Service Interest</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLeads.map((lead) => (
                  <TableRow key={lead.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback>{lead.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{lead.name}</p>
                          <p className="text-xs text-muted-foreground">Lead #{lead.id.slice(-6)}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-xs">
                        <p>{lead.email}</p>
                        <p className="text-muted-foreground">{lead.phone}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{lead.source}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{lead.serviceInterest}</Badge>
                    </TableCell>
                    <TableCell className="text-xs">{lead.assignedTo}</TableCell>
                    <TableCell>
                      <Badge className={getStatusBadgeVariant(lead.status)}>{lead.status}</Badge>
                    </TableCell>
                    <TableCell className="text-xs">{new Date(lead.createdDate).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEditLead(lead)}>
                            <Eye className="mr-2 h-4 w-4" /> View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditLead(lead)}>
                            <Edit className="mr-2 h-4 w-4" /> Edit Lead
                          </DropdownMenuItem>
                          {lead.status !== 'Lost' && (
                            <DropdownMenuItem onClick={() => handleMarkAsLost(lead)}>
                              <UserX className="mr-2 h-4 w-4" /> Mark as Lost
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleDeleteClick(lead)} className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" /> Delete Lead
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            )}
             {filteredLeads.length === 0 && !isLoading && (
                <div className="text-center py-12 text-muted-foreground">
                    <p>No leads found for the selected filters.</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
      <LeadForm isOpen={isFormOpen} setIsOpen={setIsFormOpen} lead={selectedLead} onSave={handleSaveLead} />
      <DeleteLeadAlert isOpen={isAlertOpen} onOpenChange={setIsAlertOpen} onConfirm={handleDeleteConfirm} leadName={selectedLead?.name} />
    </>
  );
}
