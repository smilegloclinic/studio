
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
  Star,
  Shield,
  BrainCircuit,
  PenSquare,
  BarChartHorizontal,
  LayoutGrid,
  FilePlus2,
  FolderKanban,
  Tags,
  ImageIcon,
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
import { Badge } from "../ui/badge";
import Image from "next/image";
import { getPlaceholderImage } from "@/lib/placeholder-images";

const overviewItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard", roles: ["Admin", "Doctor", "Receptionist", "Finance", "Author"] },
    { href: "/dashboard/dental-ai-xray", icon: BrainCircuit, label: "Dental AI X-ray Analysis", roles: ["Admin", "Doctor"], tag: "AI" },
    { href: "/dashboard/ai-test-report", icon: PenSquare, label: "AI Test Report Analysis", roles: ["Admin", "Doctor"], tag: "AI" },
    { href: "/dashboard/compare-reports", icon: BarChartHorizontal, label: "Compare Test Reports", roles: ["Admin", "Doctor"], tag: "AI" },
];

const patientManagementItems = [
    { href: "/dashboard/patients", icon: Users, label: "Patients", roles: ["Admin", "Doctor", "Receptionist", "Author"] },
    { href: "/dashboard/appointments", icon: Calendar, label: "Appointments", roles: ["Admin", "Doctor", "Receptionist"] },
    { href: "/dashboard/leads", icon: FolderOpen, label: "Leads", roles: ["Admin", "Receptionist"] },
    { href: "/dashboard/prescriptions", icon: ClipboardList, label: "Prescriptions", roles: ["Admin", "Doctor"] },
    { href: "/dashboard/odontogram", icon: Stethoscope, label: "Odontogram", roles: ["Admin", "Doctor"], tag: "Dental" },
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

const blogSubItems = [
    { href: "/dashboard/blog/new", icon: FilePlus2, label: "Add New Post", roles: ["Admin", "Author"] },
    { href: "/dashboard/content", icon: LayoutGrid, label: "All Posts", roles: ["Admin", "Author"] },
    { href: "/dashboard/blog/categories", icon: FolderKanban, label: "Categories", roles: ["Admin", "Author"] },
    { href: "/dashboard/blog/tags", icon: Tags, label: "Tags", roles: ["Admin", "Author"] },
    { href: "/dashboard/blog/media", icon: ImageIcon, label: "Media", roles: ["Admin", "Author"] },
];


const financialManagementItems = [
    { href: "/dashboard/billing", icon: Banknote, label: "Billing", roles: ["Admin", "Finance"] },
    { href: "/dashboard/financial-management/invoices", icon: Receipt, label: "Invoices", roles: ["Admin", "Finance"] },
    { href: "/dashboard/financial-management/payments", icon: CreditCard, label: "Payments", roles: ["Admin", "Finance"] },
    { href: "/dashboard/financial-management/payroll", icon: Users2, label: "Payroll", roles: ["Admin", "Finance"] },
    { href: "/dashboard/financial-management/expenses", icon: Wallet, label: "Expenses", roles: ["Admin", "Finance"] },
    { href: "/dashboard/financial-management/performance", icon: TrendingUp, label: "Performance", roles: ["Admin", "Finance"] },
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

const logoImage = getPlaceholderImage('website-logo');


export function SidebarNav() {
  const pathname = usePathname();
  const { role, user } = useAppContext();

  const [isTestReportsOpen, setIsTestReportsOpen] = React.useState(pathname.startsWith('/dashboard/test-reports'));
  const [isBlogOpen, setIsBlogOpen] = React.useState(pathname.startsWith('/dashboard/blog') || pathname.startsWith('/dashboard/content'));
  const [isPatientManagementOpen, setIsPatientManagementOpen] = React.useState(true);
  const [isFinancialManagementOpen, setIsFinancialManagementOpen] = React.useState(true);
  const [isAdministrationOpen, setIsAdministrationOpen] = React.useState(true);


  const isNavItemVisible = (itemRoles: Role[]) => {
    return itemRoles.includes(role);
  };

  const navGroups = [
    { 
      title: "Patient Management", 
      items: patientManagementItems, 
      isOpen: isPatientManagementOpen, 
      setIsOpen: setIsPatientManagementOpen,
      subMenus: [
        {
          title: "Test Reports",
          icon: Book,
          path: "/dashboard/test-reports",
          isOpen: isTestReportsOpen,
          setIsOpen: setIsTestReportsOpen,
          items: testReportsSubItems,
          roles: ["Admin", "Doctor"]
        },
      ]
    },
    { 
        title: "Content",
        items: [],
        isOpen: true,
        setIsOpen: () => {},
        subMenus: [
            {
                title: "Blog",
                icon: FileText,
                path: "/dashboard/blog",
                isOpen: isBlogOpen,
                setIsOpen: setIsBlogOpen,
                items: blogSubItems,
                roles: ["Admin", "Author"]
            }
        ]
    },
    { title: "Financial Management", items: financialManagementItems, isOpen: isFinancialManagementOpen, setIsOpen: setIsFinancialManagementOpen },
    { title: "Administration", items: administrationItems, isOpen: isAdministrationOpen, setIsOpen: setIsAdministrationOpen },
  ];

  return (
    <>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
            <Image
              src={logoImage.imageUrl}
              alt={logoImage.description}
              width={160}
              height={40}
              data-ai-hint={logoImage.imageHint}
              className="h-10 w-auto object-contain"
            />
        </Link>
      </SidebarHeader>
      <SidebarSeparator />
        <div className="p-2 flex flex-col gap-2">
            <div className="p-2 flex items-center gap-3 rounded-lg bg-sidebar-accent">
                <Avatar className="h-10 w-10">
                    <AvatarImage src={user.avatarUrl} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-semibold text-sm">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.role}</p>
                </div>
            </div>
        </div>
      <SidebarContent>
        <SidebarMenu>
            <SidebarGroup>
                <SidebarGroupLabel>Overview</SidebarGroupLabel>
                 {overviewItems.map((item) =>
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
                            {item.tag && <Badge variant="secondary" className="ml-auto">{item.tag}</Badge>}
                            </Link>
                        </SidebarMenuButton>
                        </SidebarMenuItem>
                    ) : null
                    )}
            </SidebarGroup>
            
            {navGroups.map((group) => (
              <SidebarGroup key={group.title}>
                  <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
                      <SidebarMenu>
                          {group.items.map(item => isNavItemVisible(item.roles) && (
                          <SidebarMenuItem key={item.href}>
                              <SidebarMenuButton asChild isActive={pathname.startsWith(item.href) && item.href !== '/dashboard'} tooltip={item.label}>
                                <Link href={item.href}>
                                    <item.icon />
                                    <span>{item.label}</span>
                                    {item.tag && <Badge variant="secondary" className="ml-auto">{item.tag}</Badge>}
                                </Link>
                              </SidebarMenuButton>
                          </SidebarMenuItem>
                          ))}
                          {group.subMenus?.map(subMenu => isNavItemVisible(subMenu.roles) && (
                               <SidebarMenuItem key={subMenu.path}>
                                <Collapsible open={subMenu.isOpen} onOpenChange={subMenu.setIsOpen}>
                                <SidebarMenuButton asChild isActive={pathname.startsWith(subMenu.path) || (subMenu.path === '/dashboard/blog' && pathname === '/dashboard/content')} className="justify-between">
                                    <CollapsibleTrigger asChild>
                                        <div className="flex items-center gap-2 w-full">
                                            <subMenu.icon />
                                            <span>{subMenu.title}</span>
                                            <ChevronDown className={cn("h-4 w-4 transition-transform ml-auto", subMenu.isOpen && "rotate-180")} />
                                        </div>
                                    </CollapsibleTrigger>
                                    </SidebarMenuButton>
                                    <CollapsibleContent>
                                        <SidebarMenuSub>
                                            {subMenu.items.map(subItem => isNavItemVisible(subItem.roles) && (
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
                          ))}
                      </SidebarMenu>
              </SidebarGroup>
            ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        {/* Placeholder for footer items */}
      </SidebarFooter>
    </>
  );
}
