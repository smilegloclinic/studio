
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

const leads = [
  { name: "Araceli Deckow", status: "Converted", source: "Social", phone: "887-657-9190 x5", email: "joe_dickinson11@gmail.com", icon: <UserCheck className="h-5 w-5 text-muted-foreground" /> },
  { name: "Eladio Schuppe", status: "Contacted", source: "Advertisement", phone: "502.861.1103 x8", email: "louisa39@hotmail.com", icon: <Phone className="h-5 w-5 text-orange-600 dark:text-orange-400" /> },
  { name: "Ryder Beahan", status: "Converted", source: "Walk-in", phone: "551-659-6723", email: "rowena44@hotmail.com", icon: <UserCheck className="h-5 w-5 text-muted-foreground" /> },
  { name: "Hermina Heller", status: "Converted", source: "Walk-in", phone: "(430) 619-8365", email: "bailey_marquardt@hotmail.com", icon: <UserCheck className="h-5 w-5 text-muted-foreground" /> },
  { name: "Greyson Sawayn", status: "Converted", source: "Referral", phone: "(696) 342-2698", email: "giovanny.boehm76@gmail.com", icon: <UserCheck className="h-5 w-5 text-muted-foreground" /> },
  { name: "Ava Mohr", status: "Lost", source: "Advertisement", phone: "348-928-1310", email: "karli.murray@hotmail.com", icon: <Mail className="h-5 w-5 text-red-500" /> },
  { name: "Mabel Mills", status: "New", source: "Advertisement", phone: "(330) 596-1476", email: "gertrude_mosciski73@gmail.com", icon: <UserPlus className="h-5 w-5 text-blue-600 dark:text-blue-400" /> },
  { name: "Quinten Littel", status: "Converted", source: "Referral", phone: "1-391-505-3629", email: "N/A", icon: <UserCheck className="h-5 w-5 text-muted-foreground" /> },
  { name: "Giovanny Herzog", status: "Lost", source: "Website", phone: "(240) 425-4125", email: "valentina_greenholt@hotmail.com", icon: <Mail className="h-5 w-5 text-red-500" /> },
];

const getStatusBadge = (status: string) => {
    switch (status) {
        case "Converted":
            return "bg-muted text-muted-foreground";
        case "Contacted":
            return "bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-300";
        case "Lost":
            return "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300";
        case "New":
            return "bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300";
        default:
            return "bg-secondary text-secondary-foreground";
    }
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
            {leads.map((lead, index) => (
                <div key={index} className="flex flex-col xs:flex-row xs:items-center justify-between p-3 bg-muted/50 rounded-lg space-y-2 xs:space-y-0">
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                        <p className="text-sm font-medium text-foreground truncate">
                            {lead.name}
                        </p>
                        <Badge className={cn("text-xs capitalize", getStatusBadge(lead.status))}>
                            {lead.icon}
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
            ))}
        </CardContent>
      </Card>
    </div>
  );
}
