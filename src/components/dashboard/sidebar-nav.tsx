

"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Calendar,
  Users,
  FileText,
  DollarSign,
  Building,
  ChevronDown,
  FlaskConical,
  FilePlus,
  Beaker,
  Clock,
  Droplets,
  Tag,
  Stethoscope,
  Book,
  ClipboardList,
  FolderOpen,
  Banknote,
  CreditCard,
  Users2,
  TrendingUp,
  Receipt,
  Wallet,
  Settings,
  ConciergeBell,
  Building2,
  ShieldCheck,
  Warehouse,
  CalendarCheck,
  BookText,
  FilePlus2,
  LayoutGrid,
  FolderKanban,
  Tags,
  Image,
  Star,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { useAppContext } from "@/hooks/use-app-context";
import { Role } from "@/lib/types";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard", roles: ["Admin", "Doctor", "Receptionist", "Finance", "Author"] },
  { href: "/dashboard/availability", icon: CalendarCheck, label: "My Availability", roles: ["Doctor"] },
  { href: "/dashboard/records", icon: FileText, label: "EMR", roles: ["Admin", "Doctor"] },
];

const patientManagementItems = [
    { href: "/dashboard/patients", icon: Users, label: "Patients", roles: ["Admin", "Doctor", "Receptionist", "Author"] },
    { href: "/dashboard/appointments", icon: Calendar, label: "Appointments", roles: ["Admin", "Doctor", "Receptionist"] },
    { href: "/dashboard/leads", icon: FolderOpen, label: "Leads", roles: ["Admin", "Receptionist"] },
    { href: "/dashboard/prescriptions", icon: ClipboardList, label: "Prescriptions", roles: ["Admin", "Doctor"] },
    { href: "/dashboard/odontogram", icon: Stethoscope, label: "Odontogram", roles: ["Admin", "Doctor"] },
    { href: "/dashboard/dental", icon: Stethoscope, label: "Dental", roles: ["Admin", "Doctor"] },
    { href: "/dashboard/before-after", icon: Star, label: "Before & After", roles: ["Admin", "Doctor", "Author"] },
];

const testReportsSubItems = [
    { href: "/dashboard/test-reports/tests", icon: FlaskConical, label: "Tests", roles: ["Admin", "Doctor"] },
    { href: "/dashboard/test-reports/reports", icon: FilePlus, label: "Test Reports", roles: ["Admin", "Doctor"] },
    { href: "/dashboard/test-reports/methodology", icon: Beaker, label: "Methodology", roles: ["Admin", "Doctor"] },
    { href: "/dashboard/test-reports/turnaround-time", icon: Clock, label: "Turnaround Time", roles: ["Admin", "Doctor"] },
    { href: "/dashboard/test-reports/sample-type", icon: Droplets, label: "Sample Type", roles: ["Admin", "Doctor"] },
    { href: "/dashboard/test-reports/category", icon: Tag, label: "Category", roles: ["Admin", "Doctor"] },
];

const financialManagementItems = [
    { href: "/dashboard/billing", icon: Banknote, label: "Billing", roles: ["Admin", "Finance"] },
    { href: "/dashboard/financial-management/invoices", icon: Receipt, label: "Invoices", roles: ["Admin", "Finance"] },
    { href: "/dashboard/financial-management/payments", icon: CreditCard, label: "Payments", roles: ["Admin", "Finance"] },
    { href: "/dashboard/financial-management/payroll", icon: Users2, label: "Payroll", roles: ["Admin", "Finance"] },
    { href: "/dashboard/financial-management/expenses", icon: Wallet, label: "Expenses", roles: ["Admin", "Finance"] },
    { href: "/dashboard/financial-management/performance", icon: TrendingUp, label: "Performance", roles: ["Admin", "Finance"] },
];

const blogItems = [
    { href: "/dashboard/blog/new", icon: FilePlus2, label: "Add New Post", roles: ["Admin", "Author"] },
    { href: "/dashboard/blog", icon: LayoutGrid, label: "All Posts", roles: ["Admin", "Author"] },
    { href: "/dashboard/blog/categories", icon: FolderKanban, label: "Categories", roles: ["Admin", "Author"] },
    { href: "/dashboard/blog/tags", icon: Tags, label: "Tags", roles: ["Admin", "Author"] },
    { href: "/dashboard/blog/media", icon: Image, label: "Media", roles: ["Admin", "Author"] },
];

const administrationItems = [
    { href: "/dashboard/operations", icon: Settings, label: "Operations", roles: ["Admin"] },
    { href: "/dashboard/services", icon: ConciergeBell, label: "Services", roles: ["Admin"] },
    { href: "/dashboard/departments", icon: Building2, label: "Departments", roles: ["Admin"] },
    { href: "/dashboard/clinics", icon: Building, label: "Clinics", roles: ["Admin"] },
    { href: "/dashboard/permissions", icon: ShieldCheck, label: "Permissions", roles: ["Admin"] },
    { href: "/dashboard/inventory", icon: Warehouse, label: "Inventory", roles: ["Admin"] },
    { href: "/dashboard/staff", icon: Users, label: "Staff", roles: ["Admin"] },
    { href: "/dashboard/lab-vendors", icon: Beaker, label: "Lab Vendors", roles: ["Admin"] },
];


export function SidebarNav() {
  const pathname = usePathname();
  const { role, user } = useAppContext();
  const [isPatientManagementOpen, setIsPatientManagementOpen] = React.useState(true);
  const [isTestReportsOpen, setIsTestReportsOpen] = React.useState(pathname.startsWith('/dashboard/test-reports'));
  const [isFinancialManagementOpen, setIsFinancialManagementOpen] = React.useState(true);
  const [isBlogOpen, setIsBlogOpen] = React.useState(pathname.startsWith('/dashboard/blog'));
  const [isAdministrationOpen, setIsAdministrationOpen] = React.useState(true);


  const isNavItemVisible = (itemRoles: Role[]) => {
    return itemRoles.includes(role);
  };

  return (
    <>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6 text-primary"
            >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
            </svg>
            <span className="text-lg font-semibold font-headline">ClinicFlow</span>
        </Link>
      </SidebarHeader>
      <SidebarSeparator />
        <div className="p-2 flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-sm">{user.name}</p>
            <p className="text-xs text-muted-foreground">{user.role}</p>
          </div>
        </div>
      <SidebarContent>
        <SidebarMenu>
            {navItems.map((item) =>
            isNavItemVisible(item.roles) ? (
                <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.label}
                >
                    <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                    </Link>
                </SidebarMenuButton>
                </SidebarMenuItem>
            ) : null
            )}
            
            <SidebarGroup>
                <Collapsible open={isBlogOpen} onOpenChange={setIsBlogOpen}>
                     <CollapsibleTrigger asChild>
                        <SidebarGroupLabel asChild>
                            <div className="w-full justify-between cursor-pointer flex items-center">
                                <span>Blog</span>
                                <ChevronDown className={cn("h-4 w-4 transition-transform", isBlogOpen && "rotate-180")} />
                            </div>
                        </SidebarGroupLabel>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                        <SidebarMenu>
                             {blogItems.map(item => isNavItemVisible(item.roles) && (
                                <SidebarMenuItem key={item.href}>
                                    <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.label}>
                                        <Link href={item.href}><item.icon /><span>{item.label}</span></Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </CollapsibleContent>
                </Collapsible>
            </SidebarGroup>

            <SidebarGroup>
                <Collapsible open={isFinancialManagementOpen} onOpenChange={setIsFinancialManagementOpen}>
                    <CollapsibleTrigger asChild>
                        <SidebarGroupLabel asChild>
                            <div className="w-full justify-between cursor-pointer flex items-center">
                                <span>Financial Management</span>
                                <ChevronDown className={cn("h-4 w-4 transition-transform", isFinancialManagementOpen && "rotate-180")} />
                            </div>
                        </SidebarGroupLabel>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                        <SidebarMenu>
                            {financialManagementItems.map(item => isNavItemVisible(item.roles) && (
                            <SidebarMenuItem key={item.href}>
                                <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.label}>
                                    <Link href={item.href}><item.icon /><span>{item.label}</span></Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </CollapsibleContent>
                </Collapsible>
            </SidebarGroup>

            <SidebarGroup>
                <Collapsible open={isPatientManagementOpen} onOpenChange={setIsPatientManagementOpen}>
                    <CollapsibleTrigger asChild>
                        <SidebarGroupLabel asChild>
                            <div className="w-full justify-between cursor-pointer flex items-center">
                                <span>Patient Management</span>
                                <ChevronDown className={cn("h-4 w-4 transition-transform", isPatientManagementOpen && "rotate-180")} />
                            </div>
                        </SidebarGroupLabel>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                        <SidebarMenu>
                            {patientManagementItems.map(item => isNavItemVisible(item.roles) && (
                            <SidebarMenuItem key={item.href}>
                                <SidebarMenuButton asChild isActive={pathname.startsWith(item.href)} tooltip={item.label}>
                                <Link href={item.href}><item.icon /><span>{item.label}</span></Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            ))}
                            <SidebarMenuItem>
                                <Collapsible open={isTestReportsOpen} onOpenChange={setIsTestReportsOpen}>
                                <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/test-reports')} className="justify-between">
                                    <CollapsibleTrigger asChild>
                                        <div className="flex items-center gap-2 w-full">
                                            <Book />
                                            <span>Test Reports</span>
                                            <ChevronDown className={cn("h-4 w-4 transition-transform ml-auto", isTestReportsOpen && "rotate-180")} />
                                        </div>
                                    </CollapsibleTrigger>
                                    </SidebarMenuButton>
                                    <CollapsibleContent>
                                        <SidebarMenuSub>
                                            {testReportsSubItems.map(subItem => isNavItemVisible(subItem.roles) && (
                                                <SidebarMenuSubItem key={subItem.href}>
                                                    <SidebarMenuSubButton asChild isActive={pathname === subItem.href}>
                                                        <Link href={subItem.href}><subItem.icon /><span>{subItem.label}</span></Link>
                                                    </SidebarMenuSubButton>
                                                </SidebarMenuSubItem>
                                            ))}
                                        </SidebarMenuSub>
                                    </CollapsibleContent>
                                </Collapsible>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </CollapsibleContent>
                </Collapsible>
            </SidebarGroup>
            
            <SidebarGroup>
                <Collapsible open={isAdministrationOpen} onOpenChange={setIsAdministrationOpen}>
                    <CollapsibleTrigger asChild>
                        <SidebarGroupLabel asChild>
                            <div className="w-full justify-between cursor-pointer flex items-center">
                                <span>Administration</span>
                                <ChevronDown className={cn("h-4 w-4 transition-transform", isAdministrationOpen && "rotate-180")} />
                            </div>
                        </SidebarGroupLabel>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                        <SidebarMenu>
                            {administrationItems.map(item => isNavItemVisible(item.roles) && (
                            <SidebarMenuItem key={item.href}>
                                <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.label}>
                                <Link href={item.href}><item.icon /><span>{item.label}</span></Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </CollapsibleContent>
                </Collapsible>
            </SidebarGroup>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        {/* Placeholder for footer items */}
      </SidebarFooter>
    </>
  );
}
