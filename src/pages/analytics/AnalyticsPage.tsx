import React, { useState } from "react"
import {
  Download,
  Calendar,
  Globe,
  Smartphone,
  Zap,
  TrendingUp,
  ShieldCheck,
  Server,
  ArrowUpRight
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card"
import { Button } from "../../components/ui/Button"
import { Badge } from "../../components/ui/Badge"
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "../../components/ui/Table"
import { RevenueChart, TrafficSourceChart } from "../../components/charts/DashboardCharts"
import { mockGeoData, mockDeviceStats } from "../../data/mockData"
import { useToast } from "../../components/ui/Toast"

export function AnalyticsPage() {
  const [dateFilter, setDateFilter] = useState("Last 30 Days")
  const { toast } = useToast()

  const handleExportCSV = () => {
    toast({
      title: "Export Generated",
      description: "Nexora_Analytics_Report_Q3_2026.csv has been downloaded.",
      variant: "success",
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Analytics & Metrics</h1>
          <p className="text-xs text-muted-foreground mt-1">
            End-to-end traffic acquisition, server latency, and geographical distribution.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {dateFilter}
          </Button>

          <Button size="sm" variant="secondary" onClick={handleExportCSV} className="gap-1.5">
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* SLA & System Telemetry Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-muted-foreground text-xs">
            <span>Edge p95 Latency</span>
            <Zap className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-foreground">24.6 ms</div>
          <span className="text-[11px] text-emerald-500 font-medium mt-1">-4.2ms from last deploy</span>
        </Card>

        <Card className="p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-muted-foreground text-xs">
            <span>Uptime Reliability</span>
            <Server className="h-4 w-4 text-primary" />
          </div>
          <div className="mt-2 text-2xl font-bold text-foreground">99.994%</div>
          <span className="text-[11px] text-muted-foreground mt-1">0 incidents in 90 days</span>
        </Card>

        <Card className="p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-muted-foreground text-xs">
            <span>Conversion Rate</span>
            <TrendingUp className="h-4 w-4 text-purple-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-foreground">4.82%</div>
          <span className="text-[11px] text-emerald-500 font-medium mt-1">+0.64% MoM</span>
        </Card>

        <Card className="p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-muted-foreground text-xs">
            <span>Security Blocks</span>
            <ShieldCheck className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-foreground">14,290</div>
          <span className="text-[11px] text-muted-foreground mt-1">DDoS & bot mitigation active</span>
        </Card>
      </div>

      {/* Visual Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Conversion Funnel & Revenue Influx</CardTitle>
            <CardDescription>Monthly trajectory with projection confidence intervals</CardDescription>
          </CardHeader>
          <CardContent>
            <RevenueChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Traffic Channels</CardTitle>
            <CardDescription>Attribution sources for registered developers</CardDescription>
          </CardHeader>
          <CardContent>
            <TrafficSourceChart />
          </CardContent>
        </Card>
      </div>

      {/* Geographic Distribution & Device Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Top Global Markets</CardTitle>
              <CardDescription>User and revenue density by country region</CardDescription>
            </div>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Country / Territory</TableHead>
                  <TableHead>Active Users</TableHead>
                  <TableHead>Share</TableHead>
                  <TableHead className="text-right">Monthly Revenue</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockGeoData.map((geo, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-medium text-xs flex items-center gap-2">
                      <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-mono">{geo.code}</span>
                      {geo.country}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{geo.users}</TableCell>
                    <TableCell className="text-xs">{geo.share}</TableCell>
                    <TableCell className="text-right text-xs font-semibold">{geo.revenue}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Device & Browser Fleet</CardTitle>
              <CardDescription>Client operating environments</CardDescription>
            </div>
            <Smartphone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockDeviceStats.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">{item.device}</span>
                    <span className="font-bold text-primary">{item.percentage}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <div className="text-[11px] text-muted-foreground">{item.sessions} sessions</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
