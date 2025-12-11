"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useAppContext } from "@/hooks/use-app-context";
import { Activity, Users, DollarSign, CalendarCheck } from "lucide-react";
import { appointments } from "@/lib/data";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const dailyData = [
  { date: "Mon", revenue: 550, expenses: 200 },
  { date: "Tue", revenue: 620, expenses: 250 },
  { date: "Wed", revenue: 780, expenses: 300 },
  { date: "Thu", revenue: 450, expenses: 220 },
  { date: "Fri", revenue: 980, expenses: 400 },
  { date: "Sat", revenue: 1200, expenses: 500 },
  { date: "Sun", revenue: 300, expenses: 100 },
];

const weeklyData = [
  { week: "Week 1", revenue: 4000, expenses: 1500 },
  { week: "Week 2", revenue: 3000, expenses: 1200 },
  { week: "Week 3", revenue: 5000, expenses: 2000 },
  { week: "Week 4", revenue: 4500, expenses: 1800 },
];

const monthlyData = [
    { month: "Jan", revenue: 18000, expenses: 7000 },
    { month: "Feb", revenue: 22000, expenses: 8500 },
    { month: "Mar", revenue: 25000, expenses: 9500 },
    { month: "Apr", revenue: 27000, expenses: 11000 },
    { month: "May", revenue: 24000, expenses: 10000 },
    { month: "Jun", revenue: 30000, expenses: 12000 },
];

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "hsl(var(--chart-2))",
  },
  expenses: {
    label: "Expenses",
    color: "hsl(var(--chart-5))",
  },
};

export default function DashboardPage() {
  const { user, clinic } = useAppContext();

  const today = new Date().toISOString().split("T")[0];
  const todaysAppointments = appointments.filter(
    (a) => a.date === today && a.clinicId === clinic?.id
  ).length;
  const totalPatients = 4; // Mock data
  const revenueToday = 1550; // Mock data

  const renderChart = (data: any[], dataKey: string) => (
     <ChartContainer config={chartConfig} className="w-full h-[300px]">
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis
            dataKey={dataKey}
            stroke="#888888"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#888888"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${value / 1000}k`}
          />
          <Tooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <Legend />
          <Bar
            dataKey="revenue"
            fill="var(--color-revenue)"
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="expenses"
            fill="var(--color-expenses)"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Welcome back, {user.name.split(" ")[0]}!
        </h1>
        <p className="text-muted-foreground">
          Here's a quick overview of what's happening at {clinic?.name} today.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Revenue
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${revenueToday.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              +12% from yesterday
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Patients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{totalPatients}</div>
            <p className="text-xs text-muted-foreground">+2 this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Today's Appointments
            </CardTitle>
            <CalendarCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todaysAppointments}</div>
            <p className="text-xs text-muted-foreground">2 upcoming</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Clinic Capacity
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78%</div>
            <p className="text-xs text-muted-foreground">+5% from last week</p>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Revenue Overview</CardTitle>
          <CardDescription>
            An overview of your revenue and expenses.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="daily">
            <TabsList>
              <TabsTrigger value="daily">Daily</TabsTrigger>
              <TabsTrigger value="weekly">Weekly</TabsTrigger>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
            </TabsList>
            <TabsContent value="daily" className="pt-4">
              {renderChart(dailyData, "date")}
            </TabsContent>
            <TabsContent value="weekly" className="pt-4">
              {renderChart(weeklyData, "week")}
            </TabsContent>
            <TabsContent value="monthly" className="pt-4">
              {renderChart(monthlyData, "month")}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Upcoming Appointments</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            {/* A chart would go here */}
            <p className="text-muted-foreground text-center py-12">
              Chart component will be rendered here.
            </p>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-center py-12">
              Activity feed will be rendered here.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
