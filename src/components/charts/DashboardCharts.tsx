import React, { useState } from "react"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts"
import { mockRevenueData, mockTrafficSources } from "../../data/mockData"
import { formatCurrency } from "../../lib/utils"

export function RevenueChart() {
  const [metric, setMetric] = useState<"revenue" | "users">("revenue")

  return (
    <div className="h-[300px] w-full">
      <div className="flex items-center justify-end gap-2 mb-3">
        <button
          type="button"
          onClick={() => setMetric("revenue")}
          className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
            metric === "revenue" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
          }`}
        >
          MRR Growth ($)
        </button>
        <button
          type="button"
          onClick={() => setMetric("users")}
          className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
            metric === "users" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
          }`}
        >
          Active Accounts
        </button>
      </div>

      <ResponsiveContainer width="100%" height="85%">
        <AreaChart data={mockRevenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
          <XAxis
            dataKey="month"
            stroke="hsl(var(--muted-foreground))"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="hsl(var(--muted-foreground))"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            tickFormatter={(val) => (metric === "revenue" ? `$${val / 1000}k` : `${val}`)}
          />
          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="rounded-lg border border-border bg-card p-2.5 shadow-md text-xs">
                    <span className="font-semibold text-foreground">{label}</span>
                    <div className="mt-1 text-primary font-bold">
                      {metric === "revenue"
                        ? formatCurrency(payload[0].value as number)
                        : `${payload[0].value} users`}
                    </div>
                  </div>
                )
              }
              return null
            }}
          />
          <Area
            type="monotone"
            dataKey={metric}
            stroke="hsl(var(--primary))"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorRevenue)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function UserGrowthChart() {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={mockRevenueData.slice(6)} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
          <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="rounded-lg border border-border bg-card p-2 shadow-md text-xs">
                    <span className="font-semibold text-foreground">{label}</span>
                    <div className="text-primary font-bold">{payload[0].value} New Users</div>
                  </div>
                )
              }
              return null
            }}
          />
          <Bar dataKey="users" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function TrafficSourceChart() {
  return (
    <div className="h-[280px] w-full flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={mockTrafficSources}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={85}
            paddingAngle={4}
            dataKey="value"
          >
            {mockTrafficSources.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="rounded-lg border border-border bg-card p-2 shadow-md text-xs">
                    <span className="font-medium text-foreground">{payload[0].name}</span>
                    <div className="font-bold text-primary">{payload[0].value}% of traffic</div>
                  </div>
                )
              }
              return null
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
