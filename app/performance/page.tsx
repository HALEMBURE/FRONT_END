"use client"

import React from "react"
import { AppLayout } from "@/components/layout/AppLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { MetricCard } from "@/components/medical/MetricCard"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Activity, Cpu, HardDrive, Clock } from "lucide-react"

const performanceHistory = [
  { time: "00:00", gpu: 45, cpu: 32, memory: 4.2 },
  { time: "04:00", gpu: 67, cpu: 48, memory: 6.8 },
  { time: "08:00", gpu: 82, cpu: 62, memory: 7.5 },
  { time: "12:00", gpu: 88, cpu: 78, memory: 8.2 },
  { time: "16:00", gpu: 75, cpu: 55, memory: 7.1 },
  { time: "20:00", gpu: 56, cpu: 42, memory: 5.8 },
]

const latencyData = [
  { operation: "Loading", latency: 0.5 },
  { operation: "Preprocessing", latency: 1.2 },
  { operation: "Enhancement", latency: 2.4 },
  { operation: "Segmentation", latency: 1.8 },
  { operation: "Evaluation", latency: 0.8 },
]

export default function PerformancePage() {
  return (
    <AppLayout
      topNavProps={{
        title: "Model Performance",
        breadcrumb: [
          { label: "Dashboard", href: "/" },
          { label: "Model Performance" },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-medical-light mb-2">
            System & Model Performance
          </h1>
          <p className="text-medical-slate">
            Real-time monitoring and analysis of system resources and model metrics
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <MetricCard
            title="GPU Utilization"
            value="88"
            unit="%"
            trend={5}
            icon={<Activity size={20} />}
          />
          <MetricCard
            title="CPU Utilization"
            value="62"
            unit="%"
            trend={-8}
            icon={<Cpu size={20} />}
          />
          <MetricCard
            title="Memory Usage"
            value="8.2"
            unit="GB"
            trend={2}
            icon={<HardDrive size={20} />}
          />
          <MetricCard
            title="Avg Latency"
            value="1.4"
            unit="s"
            trend={-12}
            variant="success"
            icon={<Clock size={20} />}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-6">
          {/* Resource Usage */}
          <Card>
            <CardHeader>
              <CardTitle>Resource Utilization (24h)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={performanceHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(58, 69, 87, 0.3)" />
                  <XAxis stroke="#3A4557" dataKey="time" />
                  <YAxis stroke="#3A4557" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1A2847",
                      border: "1px solid #3A4557",
                    }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="gpu"
                    stackId="1"
                    stroke="#0EA5E9"
                    fill="#0EA5E9"
                    fillOpacity={0.6}
                    name="GPU %"
                  />
                  <Area
                    type="monotone"
                    dataKey="cpu"
                    stackId="2"
                    stroke="#10B981"
                    fill="#10B981"
                    fillOpacity={0.6}
                    name="CPU %"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Operation Latency */}
          <Card>
            <CardHeader>
              <CardTitle>Operation Latency</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={latencyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(58, 69, 87, 0.3)" />
                  <XAxis stroke="#3A4557" dataKey="operation" />
                  <YAxis stroke="#3A4557" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1A2847",
                      border: "1px solid #3A4557",
                    }}
                  />
                  <Bar dataKey="latency" fill="#0EA5E9" name="Latency (s)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Memory Performance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-medical-slate">Used</span>
                <span className="text-medical-light font-medium">8.2 GB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-medical-slate">Available</span>
                <span className="text-medical-light font-medium">15.8 GB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-medical-slate">Total</span>
                <span className="text-medical-light font-medium">24.0 GB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-medical-slate">Usage</span>
                <span className="text-medical-accent font-medium">34.2%</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">GPU Performance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-medical-slate">Utilization</span>
                <span className="text-medical-light font-medium">88%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-medical-slate">Temperature</span>
                <span className="text-medical-light font-medium">65°C</span>
              </div>
              <div className="flex justify-between">
                <span className="text-medical-slate">Memory</span>
                <span className="text-medical-light font-medium">6.2GB / 8GB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-medical-slate">Clock Rate</span>
                <span className="text-medical-light font-medium">1.8 GHz</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Throughput</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-medical-slate">Current</span>
                <span className="text-medical-light font-medium">48 vol/hr</span>
              </div>
              <div className="flex justify-between">
                <span className="text-medical-slate">Peak</span>
                <span className="text-medical-light font-medium">64 vol/hr</span>
              </div>
              <div className="flex justify-between">
                <span className="text-medical-slate">Average</span>
                <span className="text-medical-light font-medium">42 vol/hr</span>
              </div>
              <div className="flex justify-between">
                <span className="text-medical-slate">Queue</span>
                <span className="text-medical-light font-medium">3 volumes</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
