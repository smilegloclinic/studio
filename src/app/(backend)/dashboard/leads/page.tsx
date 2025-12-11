
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Users, Phone, Mail, UserPlus, UserCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { leads } from "@/lib/data";

const getStatusBadge = (status: string) => {
    let icon;
    let className;

    switch (status) {
        case "Converted":
            icon = <UserCheck className="h-4 w-4" />;
            className = "bg-muted text-muted-foreground";
            break;
        case "Contacted":
            icon = <Phone className="h-4 w-4" />;
            className = "bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-300";
            break;
        case "Lost":
            icon = <Mail className="h-4 w-4" />;
            className = "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300";
            break;
        case "New":
            icon = <UserPlus className="h-4 w-4" />;
            className = "bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300";
            break;
        default:
            icon = null;
            className = "bg-secondary text-secondary-foreground";
    }
    return { icon, className };
}


export default function LeadsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Leads Management
          </h1>
          <p className="text-muted-foreground">
            Track and manage all potential patient leads.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Lead
        </Button>
      </div>

       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{leads.length}</div>
            <p className="text-xs text-muted-foreground">+5 vs last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Leads</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{leads.filter(l => l.status === 'New').length}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Converted</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{leads.filter(l => l.status === 'Converted').length}</div>
            <p className="text-xs text-muted-foreground">Conversion rate: 60%</p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lost Leads</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{leads.filter(l => l.status === 'Lost').length}</div>
            <p className="text-xs text-muted-foreground">2 this month</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Leads</CardTitle>
          <CardDescription>
            A list of all leads from various sources.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            {leads.map((lead, index) => {
                const { icon, className } = getStatusBadge(lead.status);
                return (
                    <div key={index} className="flex flex-col xs:flex-row xs:items-center justify-between p-3 bg-muted/50 rounded-lg space-y-2 xs:space-y-0">
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2">
                            <p className="text-sm font-medium text-foreground truncate">
                                {lead.name}
                            </p>
                            <Badge className={cn("text-xs capitalize", className)}>
                                {icon}
                                <span className="ml-1 hidden xs:inline">{lead.status}</span>
                            </Badge>
                            </div>
                            <div className="flex flex-col xs:flex-row xs:items-center xs:space-x-4 mt-1 text-xs text-gray-500">
                            <span className="flex items-center">
                                <Phone className="h-3 w-3 mr-1" />
                                {lead.phone}
                            </span>
                            <span className="flex items-center truncate">
                                <Mail className="h-3 w-3 mr-1" />
                                {lead.email}
                            </span>
                            </div>
                        </div>
                        <div className="flex items-center space-x-2 xs:ml-3">
                            <Badge variant="outline" className="text-xs">
                            {lead.source}
                            </Badge>
                        </div>
                    </div>
                )
            })}
        </CardContent>
      </Card>
    </div>
  );
}
