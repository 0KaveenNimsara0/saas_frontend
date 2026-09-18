import React, { useState } from "react"
import { Link } from "react-router-dom"
import {
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  CreditCard,
  Activity,
  ArrowUpRight,
  Plus,
  Filter,
  Download,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card"
import { Button } from "../../components/ui/Button"
import { Badge } from "../../components/ui/Badge"
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "../../components/ui/Table"
import { Avatar } from "../../components/ui/Avatar"
import { RevenueChart, UserGrowthChart } from "../../components/charts/DashboardCharts"
import { mockTransactions, mockActivities, mockProjects } from "../../data/mockData"
import { formatCurrency } from "../../lib/utils"

export function DashboardOverview() {
  const [timeRange, setTimeRange] = useState("30d")

  const stats = [
    {
      title: "Total Recurring Revenue",
      value: "$104,500",
      change: "+14.6%",
      trend: "up",
      description: "vs. previous 30 days",
      icon: DollarSign,
    },
    {
      title: "Active Subscribers",
      value: "9,940",
      change: "+8.2%",
      trend: "up",
      description: "1,240 new signups",
      icon: Users,
    },
    {
      title: "Gross Margin",
      value: "84.2%",
      change: "+1.8%",
      trend: "up",
      description: "Infrastructure optimized",
      icon: Activity,
    },
    {
      title: "Average Churn Rate",
      value: "1.42%",
      change: "-0.3%",
      trend: "up", // lower churn is good
      description: "Industry benchmark: 3.2%",
      icon: TrendingDown,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Dashboard</h1>
          <p className="text-xs text-muted-foreground mt-1">
            Real-time telemetry, revenue velocity, and deployment overview.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="inline-flex rounded-lg border border-border bg-card p-1 text-xs">
            {["7d", "30d", "90d", "1y"].map((range) => (
              <button
                key={range}
                type="button"
                onClick={() => setTimeRange(range)}
                className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                  timeRange === range
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {range}
              </button>
            ))}
          </div>

          <Link to="/ai">
            <Button size="sm" variant="outline" className="gap-1.5 border-primary/40 text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              AI Insights
            </Button>
          </Link>

          <Link to="/projects">
            <Button size="sm" className="gap-1.5">
              <Plus className="h-4 w-4" />
              New Project
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <Card key={idx} className="relative overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="mt-1 flex items-center gap-1.5 text-xs">
                  <span className="font-semibold text-emerald-500 flex items-center">
                    {stat.change}
                  </span>
                  <span className="text-muted-foreground">{stat.description}</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Revenue Velocity & Growth</CardTitle>
              <CardDescription>Monthly recurring revenue trajectory across all billing tiers</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <RevenueChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>User Acquisition</CardTitle>
            <CardDescription>Verified developer signups by month</CardDescription>
          </CardHeader>
          <CardContent>
            <UserGrowthChart />
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Recent Transactions & Live Feed */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Transactions Table */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Invoices & Transactions</CardTitle>
              <CardDescription>Real-time billing transactions through Stripe & payment gateways</CardDescription>
            </div>
            <Link to="/analytics">
              <Button variant="ghost" size="sm" className="text-xs gap-1">
                View all <ArrowUpRight className="h-3 w-3" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockTransactions.map((tx) => (
                  <TableRow key={tx.id}>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <Avatar src={tx.customer.avatar} fallback={tx.customer.name} size="sm" />
                        <div className="flex flex-col">
                          <span className="font-medium text-xs text-foreground">{tx.customer.name}</span>
                          <span className="text-[11px] text-muted-foreground">{tx.customer.email}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{tx.plan}</TableCell>
                    <TableCell className="text-xs font-semibold">{formatCurrency(tx.amount)}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          tx.status === "Completed"
                            ? "success"
                            : tx.status === "Pending"
                            ? "warning"
                            : "destructive"
                        }
                        className="text-[10px]"
                      >
                        {tx.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right text-xs text-muted-foreground">{tx.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Live Activity Stream */}
        <Card>
          <CardHeader>
            <CardTitle>Real-time Audit Feed</CardTitle>
            <CardDescription>Security events, deployments, and access logs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockActivities.map((act) => (
                <div key={act.id} className="flex items-start gap-3 text-xs">
                  <Avatar src={act.user.avatar} fallback={act.user.name} size="sm" className="mt-0.5" />
                  <div className="flex-1 leading-snug">
                    <span className="font-semibold text-foreground">{act.user.name} </span>
                    <span className="text-muted-foreground">{act.action} </span>
                    <span className="font-medium text-primary">{act.target}</span>
                    <div className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {act.timestamp}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
