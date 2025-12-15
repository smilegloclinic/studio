
"use client";

import * as React from "react";
import { Check, ChevronsUpDown, PlusCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import type { Service } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

interface MultiSelectServiceProps {
  category: "Dental" | "Skin" | "Hair" | "General";
  initialSelectedServices?: string[];
  onChange?: (selected: { id: string; price: number }[]) => void;
}

export function MultiSelectService({
  category,
  initialSelectedServices = [],
  onChange,
}: MultiSelectServiceProps) {
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [allServices, setAllServices] = React.useState<Service[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [selectedServices, setSelectedServices] = React.useState<Map<string, { price: number; name: string }>>(
    new Map()
  );
  
  const availableServices = React.useMemo(() => {
    return allServices
      .filter(s => s.category === category)
      .filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
  }, [allServices, category, search]);

  React.useEffect(() => {
    const fetchServices = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('/api/services');
        const result = await response.json();
        if (result.success) {
          setAllServices(result.data);
        } else {
          toast({ title: "Error", description: "Failed to fetch services.", variant: "destructive" });
        }
      } catch (error) {
        toast({ title: "Error", description: "An error occurred while fetching services.", variant: "destructive" });
      } finally {
        setIsLoading(false);
      }
    };
    fetchServices();
  }, [toast]);
  

  React.useEffect(() => {
    if (allServices.length > 0) {
        const initialMap = new Map();
        initialSelectedServices.forEach(id => {
        const service = allServices.find(s => s.id === id);
        if (service) {
            initialMap.set(id, { price: service.price, name: service.name });
        }
        });
        setSelectedServices(initialMap);
    }
  }, [initialSelectedServices, allServices]);

  const handleSelect = (serviceId: string) => {
    const service = allServices.find(s => s.id === serviceId);
    if (!service) return;

    const newMap = new Map(selectedServices);
    if (newMap.has(service.id)) {
      newMap.delete(service.id);
    } else {
      newMap.set(service.id, { price: service.price, name: service.name });
    }
    setSelectedServices(newMap);
    
    if (onChange) {
      const output = Array.from(newMap.entries()).map(([id, { price }]) => ({ id, price }));
      onChange(output);
    }
    // Do not close popover on select to allow multiple selections
    setSearch(""); // Reset search after selection
  };
  
  const handleRemove = (id: string) => {
    const newMap = new Map(selectedServices);
    newMap.delete(id);
    setSelectedServices(newMap);
  }

  const handlePriceChange = (id: string, newPrice: number) => {
    const newMap = new Map(selectedServices);
    const service = newMap.get(id);
    if (service) {
      newMap.set(id, { ...service, price: newPrice });
      setSelectedServices(newMap);

      if (onChange) {
        const output = Array.from(newMap.entries()).map(([serviceId, { price }]) => ({ id: serviceId, price }));
        onChange(output);
      }
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  };
  
  const totalCost = React.useMemo(() => {
    return Array.from(selectedServices.values()).reduce((total, { price }) => total + price, 0);
  }, [selectedServices]);

  return (
    <div className="space-y-4">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between"
            disabled={isLoading}
          >
            <div className="flex gap-1 items-center">
              <PlusCircle className="mr-2 h-4 w-4" />
              {isLoading ? "Loading services..." : (
                selectedServices.size > 0 
                ? `${selectedServices.size} service(s) selected` 
                : "Select services..."
              )}
            </div>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
          <Command shouldFilter={false}>
            <CommandInput 
              placeholder="Search services..." 
              value={search}
              onValueChange={setSearch}
            />
            <CommandList>
              <CommandEmpty>No service found.</CommandEmpty>
              <CommandGroup>
                {availableServices.map((service) => (
                  <CommandItem
                    key={service.id}
                    value={service.id} // Use unique ID for value
                    onSelect={() => handleSelect(service.id)}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        selectedServices.has(service.id) ? "opacity-100" : "opacity-0"
                      )}
                    />
                    <div className="flex-1">{service.name}</div>
                    <div className="text-sm text-muted-foreground">{formatCurrency(service.price)}</div>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {selectedServices.size > 0 && (
        <div className="space-y-3 rounded-lg border p-4">
            <h4 className="font-medium">Selected Treatments</h4>
          {Array.from(selectedServices.entries()).map(([id, { name, price }]) => (
            <div key={id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 p-2 rounded-md bg-muted/50">
              <span className="text-sm font-medium">{name}</span>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Input
                  type="number"
                  value={price}
                  onChange={(e) => handlePriceChange(id, parseFloat(e.target.value) || 0)}
                  className="w-full sm:w-32 h-8"
                  prefix="₹"
                />
                 <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleRemove(id)}>
                   <X className="h-4 w-4" />
                 </Button>
              </div>
            </div>
          ))}
          <div className="flex justify-end items-center pt-3 mt-3 border-t">
              <span className="text-sm font-medium">Total Cost:</span>
              <span className="text-lg font-bold ml-2">{formatCurrency(totalCost)}</span>
          </div>
        </div>
      )}
    </div>
  );
}
