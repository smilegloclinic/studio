
"use client";

import { useState, useEffect, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import {
  Package,
  AlertTriangle,
  TrendingDown,
  DollarSign,
  Search,
  RefreshCw,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Calendar,
  TrendingUp,
  Plus
} from 'lucide-react';
import type { Medicine, InventoryStats } from '@/lib/types';
import { inventory as allInventory, inventoryStats as initialStats } from '@/lib/data';
import { useAppContext } from '@/hooks/use-app-context';

export default function InventoryPage() {
  const { clinic } = useAppContext();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const medicines = useMemo(() => {
    return allInventory.filter(item => item.clinicId === clinic?.id);
  }, [clinic]);

  const stats = useMemo(() => {
    return {
      totalItems: medicines.length,
      lowStockItems: medicines.filter(m => m.quantity > 0 && m.quantity <= m.lowStockAlert).length,
      outOfStockItems: medicines.filter(m => m.quantity === 0).length,
      totalValue: medicines.reduce((sum, m) => sum + m.quantity * m.unitPrice, 0),
    };
  }, [medicines]);

  const filteredMedicines = useMemo(() => {
    return medicines.filter(medicine => {
      const term = searchTerm.toLowerCase();
      const categoryMatch = selectedCategory === 'all' || medicine.category === selectedCategory;
      const searchMatch =
        medicine.name.toLowerCase().includes(term) ||
        medicine.manufacturer.toLowerCase().includes(term) ||
        medicine.batchNumber.toLowerCase().includes(term);
      return categoryMatch && searchMatch;
    });
  }, [searchTerm, selectedCategory, medicines]);

  const categories = useMemo(() => {
    return ["all", ...Array.from(new Set(medicines.map(m => m.category)))];
  }, [medicines]);

  const getStockLevel = (quantity: number, lowStockAlert: number) => {
    if (lowStockAlert === 0) return 100;
    const percentage = (quantity / (lowStockAlert * 2)) * 100;
    return Math.min(percentage, 100);
  };

  const getStockStatus = (quantity: number, lowStockAlert: number) => {
    if (quantity === 0)
      return { label: "Out of Stock", color: "bg-red-100 text-red-800" };
    if (quantity <= lowStockAlert)
      return { label: "Low Stock", color: "bg-orange-100 text-orange-800" };
    return { label: "In Stock", color: "bg-green-100 text-green-800" };
  };

  const isExpiringSoon = (expiryDate: Date) => {
    const today = new Date();
    const threeMonths = new Date(today.getFullYear(), today.getMonth() + 3, today.getDate());
    return expiryDate <= threeMonths;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Inventory Management
          </h1>
          <p className="text-muted-foreground mt-1">
            Track medical supplies and medication stock for {clinic?.name}
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
           <Button size="sm">
             <Plus className="h-4 w-4 mr-2" />
             Add Item
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Items</p>
                <p className="text-3xl font-bold text-foreground">{stats.totalItems}</p>
              </div>
              <Package className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Low Stock</p>
                <p className="text-3xl font-bold text-orange-600">{stats.lowStockItems}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Out of Stock</p>
                <p className="text-3xl font-bold text-red-600">{stats.outOfStockItems}</p>
              </div>
              <TrendingDown className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Value</p>
                <p className="text-3xl font-bold text-green-600">{formatCurrency(stats.totalValue)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, manufacturer, or batch number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full"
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
          </div>
        </CardContent>
      </Card>

      {/* Inventory Table */}
      <Card>
        <CardHeader>
          <CardTitle>Medicine & Supplies Inventory</CardTitle>
          <CardDescription>
            Monitor stock levels, expiry dates, and inventory values
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[200px]">Item Details</TableHead>
                  <TableHead className="min-w-[120px]">Category</TableHead>
                  <TableHead className="min-w-[140px]">Stock Level</TableHead>
                  <TableHead className="min-w-[120px]">Unit Price</TableHead>
                  <TableHead className="min-w-[130px]">Total Value</TableHead>
                  <TableHead className="min-w-[130px]">Expiry Date</TableHead>
                  <TableHead className="min-w-[100px]">Status</TableHead>
                  <TableHead className="text-right min-w-[120px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMedicines.map((medicine) => {
                  const stockStatus = getStockStatus(medicine.quantity, medicine.lowStockAlert);
                  const stockLevel = getStockLevel(medicine.quantity, medicine.lowStockAlert);
                  const isExpiring = isExpiringSoon(medicine.expiryDate);

                  return (
                    <TableRow key={medicine.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{medicine.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {medicine.manufacturer} • Batch: {medicine.batchNumber}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell><Badge variant="outline">{medicine.category}</Badge></TableCell>
                      <TableCell>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>{medicine.quantity} units</span>
                            <span className="text-muted-foreground">Min: {medicine.lowStockAlert}</span>
                          </div>
                          <Progress value={stockLevel} className="h-2" />
                        </div>
                      </TableCell>
                      <TableCell>{formatCurrency(medicine.unitPrice)}</TableCell>
                      <TableCell><div className="font-medium">{formatCurrency(medicine.quantity * medicine.unitPrice)}</div></TableCell>
                      <TableCell>
                        <div className={isExpiring ? "text-orange-600" : ""}>
                          {formatDate(medicine.expiryDate)}
                          {isExpiring && <div className="text-xs text-orange-600">Expiring Soon</div>}
                        </div>
                      </TableCell>
                      <TableCell><Badge className={`text-xs ${stockStatus.color}`}>{stockStatus.label}</Badge></TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                               <span className="sr-only">Open menu</span>
                               <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem><Eye className="mr-2 h-4 w-4" /> View Details</DropdownMenuItem>
                            <DropdownMenuItem><Edit className="mr-2 h-4 w-4" /> Edit Item</DropdownMenuItem>
                            <DropdownMenuItem><TrendingUp className="mr-2 h-4 w-4" /> Add Stock</DropdownMenuItem>
                            <DropdownMenuItem><TrendingDown className="mr-2 h-4 w-4" /> Remove Stock</DropdownMenuItem>
                            <DropdownMenuItem><Calendar className="mr-2 h-4 w-4" /> Update Expiry</DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600"><Trash2 className="mr-2 h-4 w-4" /> Delete Item</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {filteredMedicines.map((medicine) => {
              const stockStatus = getStockStatus(medicine.quantity, medicine.lowStockAlert);
              const stockLevel = getStockLevel(medicine.quantity, medicine.lowStockAlert);
              const isExpiring = isExpiringSoon(medicine.expiryDate);

              return (
                <div key={medicine.id} className="border rounded-lg p-4 space-y-3 bg-card shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="font-semibold text-lg">{medicine.name}</div>
                      <div className="text-sm text-muted-foreground mt-1">{medicine.manufacturer}</div>
                    </div>
                    <Badge className={`text-xs ${stockStatus.color}`}>{stockStatus.label}</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Stock Level</span>
                      <span className="font-medium">{medicine.quantity} units</span>
                    </div>
                    <Progress value={stockLevel} className="h-2" />
                    <div className="text-xs text-gray-500">Low stock alert: {medicine.lowStockAlert} units</div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-2 border-t">
                    <div className="space-y-1">
                      <div className="text-xs text-gray-500 uppercase tracking-wide">Category</div>
                      <Badge variant="outline" className="text-xs">{medicine.category}</Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs text-gray-500 uppercase tracking-wide">Unit Price</div>
                      <div className="text-sm font-medium">{formatCurrency(medicine.unitPrice)}</div>
                    </div>
                    <div className="space-y-1">
                        <div className="text-xs text-gray-500 uppercase tracking-wide">Total Value</div>
                        <div className="text-sm font-medium">{formatCurrency(medicine.quantity * medicine.unitPrice)}</div>
                      </div>
                    <div className="space-y-1">
                      <div className="text-xs text-gray-500 uppercase tracking-wide">Expiry</div>
                      <div className={`text-sm ${isExpiring ? 'text-orange-600' : ''}`}>{formatDate(medicine.expiryDate)}</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t">
                      <div className="text-xs text-gray-500">Batch: {medicine.batchNumber}</div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="sm">
                            <MoreVertical className="h-4 w-4 mr-1" />
                            Actions
                          </Button>
                        </DropdownMenuTrigger>
                         <DropdownMenuContent align="end">
                            <DropdownMenuItem><Eye className="mr-2 h-4 w-4" /> View Details</DropdownMenuItem>
                            <DropdownMenuItem><Edit className="mr-2 h-4 w-4" /> Edit Item</DropdownMenuItem>
                            <DropdownMenuItem><TrendingUp className="mr-2 h-4 w-4" /> Add Stock</DropdownMenuItem>
                            <DropdownMenuItem><TrendingDown className="mr-2 h-4 w-4" /> Remove Stock</DropdownMenuItem>
                            <DropdownMenuItem><Calendar className="mr-2 h-4 w-4" /> Update Expiry</DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600"><Trash2 className="mr-2 h-4 w-4" /> Delete Item</DropdownMenuItem>
                          </DropdownMenuContent>
                      </DropdownMenu>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredMedicines.length === 0 && (
            <div className="text-center py-12">
              <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No inventory items found</h3>
              <p className="text-gray-500 mb-4">No items found for {clinic?.name}.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
