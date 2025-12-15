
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
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Search,
  Plus,
  RefreshCw,
  Stethoscope,
  Activity,
  DollarSign,
  Clock,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Users,
  Loader2,
} from "lucide-react";
import type { Service } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { useAppContext } from "@/hooks/use-app-context";

export default function ServicesPage() {
  const { clinic } = useAppContext();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchServices = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/services');
      const result = await response.json();
      if (result.success) {
        setServices(result.data);
      } else {
        toast({ title: "Error", description: "Failed to fetch services.", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "An error occurred while fetching services.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);
  
  const filteredServices = useMemo(() => {
    return services.filter(service => {
        const term = searchTerm.toLowerCase();
        // Filter by clinic type
        const clinicTypeMatch = clinic ? service.category === clinic.type : true;
        const categoryMatch = selectedCategory === 'all' || service.category === selectedCategory;
        const departmentMatch = selectedDepartment === 'all' || service.department === selectedDepartment;
        const searchMatch = 
            service.name.toLowerCase().includes(term) ||
            (service.description && service.description.toLowerCase().includes(term)) ||
            service.department.toLowerCase().includes(term);
        return clinicTypeMatch && categoryMatch && departmentMatch && searchMatch;
    });
  }, [searchTerm, selectedCategory, selectedDepartment, services, clinic]);

  const categories = useMemo(() => {
    if (!clinic) return [];
    return ["all", ...Array.from(new Set(services.filter(s => s.category === clinic.type).map(s => s.category)))];
  }, [services, clinic]);
  
  const departments = useMemo(() => {
    if (!clinic) return [];
    return ["all", ...Array.from(new Set(services.filter(s => s.category === clinic.type).map(s => s.department)))];
  }, [services, clinic]);

  const totalServices = filteredServices.length;
  const activeServices = filteredServices.filter(s => s.isActive).length;
  const totalRevenue = filteredServices.filter(s => s.isActive).reduce((sum, s) => sum + s.price, 0);
  const avgDuration = totalServices > 0 ? Math.round(filteredServices.reduce((sum, s) => sum + s.duration, 0) / totalServices) : 0;
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  };
  
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  }
  
  const getStatusBadge = (isActive: boolean) => {
    return isActive
      ? { label: "Active", color: "bg-green-100 text-green-800" }
      : { label: "Inactive", color: "bg-muted text-muted-foreground" };
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Services
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage medical services and pricing for {clinic?.name}
          </p>
        </div>
        <div className="flex-shrink-0 flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={fetchServices} disabled={isLoading}>
            <RefreshCw className={cn("h-4 w-4 mr-2", isLoading && "animate-spin")} />
            Refresh
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Service
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Services</p>
                  <p className="text-3xl font-bold text-foreground">{totalServices}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Stethoscope className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Services</p>
                  <p className="text-3xl font-bold text-green-600">{activeServices}</p>
                </div>
                 <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Activity className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Revenue Potential</p>
                  <p className="text-3xl font-bold text-primary">{formatCurrency(totalRevenue)}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
           <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Avg Duration</p>
                  <p className="text-3xl font-bold text-purple-600">{formatDuration(avgDuration)}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Clock className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
      </div>

       <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search services by name, description, or department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                {departments.map((department) => (
                  <SelectItem key={department} value={department}>
                    {department === "all" ? "All Departments" : department}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
      
       <Card>
          <CardHeader>
            <CardTitle>Services Directory</CardTitle>
            <CardDescription>
              Manage and configure available medical services
            </CardDescription>
          </CardHeader>
          <CardContent>
             {isLoading ? (
                <div className="flex justify-center items-center h-64">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
             ) : (
             <div className="hidden md:block">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="min-w-[200px]">Service</TableHead>
                            <TableHead className="min-w-[120px]">Category</TableHead>
                            <TableHead className="min-w-[140px]">Department</TableHead>
                            <TableHead className="min-w-[100px]">Duration</TableHead>
                            <TableHead className="min-w-[100px]">Price</TableHead>
                            <TableHead className="min-w-[100px]">Max/Day</TableHead>
                            <TableHead className="min-w-[100px]">Status</TableHead>
                            <TableHead className="text-right min-w-[120px]">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredServices.map(service => {
                            const statusBadge = getStatusBadge(service.isActive);
                            return (
                                <TableRow key={service.id}>
                                    <TableCell>
                                        <div>
                                            <div className="font-medium">{service.name}</div>
                                            <div className="text-sm text-gray-500">{service.description}</div>
                                        </div>
                                    </TableCell>
                                    <TableCell><Badge variant="outline">{service.category}</Badge></TableCell>
                                    <TableCell>{service.department}</TableCell>
                                    <TableCell>{formatDuration(service.duration)}</TableCell>
                                    <TableCell className="font-medium">{formatCurrency(service.price)}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center space-x-2">
                                            <Users className="h-4 w-4 text-gray-400" />
                                            <span>{service.maxBookingsPerDay}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge className={`text-xs ${statusBadge.color}`}>{statusBadge.label}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                 <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                                    <span className="sr-only">Open menu</span>
                                                    <MoreVertical className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem><Eye className="mr-2 h-4 w-4"/>View Details</DropdownMenuItem>
                                                <DropdownMenuItem><Edit className="mr-2 h-4 w-4"/>Edit Service</DropdownMenuItem>
                                                <DropdownMenuItem className="text-red-600"><Trash2 className="mr-2 h-4 w-4"/>Delete Service</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
             </div>
             )}
              {filteredServices.length === 0 && !isLoading && (
                <div className="text-center py-12">
                    <Stethoscope className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No services found</h3>
                    <p className="text-gray-500 mb-4">No services match the criteria for {clinic?.name}.</p>
                    <Button variant="outline" onClick={() => { setSearchTerm(""); setSelectedCategory("all"); setSelectedDepartment("all") }}>Clear Filters</Button>
                </div>
            )}
          </CardContent>
        </Card>
    </div>
  );
}
