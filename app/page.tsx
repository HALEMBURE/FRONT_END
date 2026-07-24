"use client"

import React, { useState } from "react"
import { AppLayout } from "@/components/layout/AppLayout"
import { MetricCard } from "@/components/medical/MetricCard"
import { WorkflowVisualization } from "@/components/medical/WorkflowVisualization"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Badge, StatusDot } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs"
import {
  Upload,
  BarChart3,
  Zap,
  Brain,
  Database,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
  Plus,
  ExternalLink,
  Search,
} from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import clsx from "clsx"

// Mock data for studies
const mockStudies = [
  {
    id: "STU-2024-001",
    patientId: "PAT-5847",
    mriType: "Brain MRI",
    modality: "T1",
    status: "Enhancement Complete",
    lastUpdated: "2 hours ago",
    slices: 148,
    resolution: "512x512",
  },
  {
    id: "STU-2024-002",
    patientId: "PAT-5848",
    mriType: "Spine MRI",
    modality: "T2",
    status: "Processing",
    lastUpdated: "15 minutes ago",
    slices: 96,
    resolution: "256x256",
  },
  {
    id: "STU-2024-003",
    patientId: "PAT-5849",
    mriType: "Brain MRI",
    modality: "FLAIR",
    status: "Segmentation Complete",
    lastUpdated: "1 hour ago",
    slices: 160,
    resolution: "512x512",
  },
  {
    id: "STU-2024-004",
    patientId: "PAT-5850",
    mriType: "Brain MRI",
    modality: "T1c",
    status: "Ready",
    lastUpdated: "4 hours ago",
    slices: 140,
    resolution: "512x512",
  },
]

// Mock workflow steps
const workflowSteps = [
  {
    id: "upload",
    title: "MRI Upload",
    description: "Load and validate MRI DICOM files",
    icon: <Upload size={20} />,
    status: "completed" as const,
    processingTime: "0.5s",
  },
  {
    id: "analysis",
    title: "Dataset Analysis",
    description: "Statistical analysis and quality assessment",
    icon: <BarChart3 size={20} />,
    status: "completed" as const,
    processingTime: "1.2s",
  },
  {
    id: "preprocessing",
    title: "Preprocessing",
    description: "Normalization and artifact reduction",
    icon: <Zap size={20} />,
    status: "completed" as const,
    processingTime: "2.1s",
  },
  {
    id: "enhancement",
    title: "AI Enhancement",
    description: "Neural network enhancement processing",
    icon: <Brain size={20} />,
    status: "processing" as const,
    progress: 65,
    processingTime: "3.2s elapsed",
  },
  {
    id: "segmentation",
    title: "ROI Segmentation",
    description: "Anatomical region identification",
    icon: <Database size={20} />,
    status: "pending" as const,
  },
  {
    id: "evaluation",
    title: "Evaluation",
    description: "Quality and performance metrics",
    icon: <BarChart3 size={20} />,
    status: "pending" as const,
  },
  {
    id: "report",
    title: "Report",
    description: "Generate analysis report",
    icon: <FileText size={20} />,
    status: "pending" as const,
  },
]

const chartData = [
  { name: "Mon", studies: 12, enhanced: 8, segmented: 6 },
  { name: "Tue", studies: 15, enhanced: 12, segmented: 9 },
  { name: "Wed", studies: 18, enhanced: 14, segmented: 11 },
  { name: "Thu", studies: 22, enhanced: 18, segmented: 14 },
  { name: "Fri", studies: 25, enhanced: 20, segmented: 16 },
  { name: "Sat", studies: 16, enhanced: 13, segmented: 10 },
  { name: "Sun", studies: 10, enhanced: 7, segmented: 5 },
]

const metricsData = [
  { name: "PSNR", value: 34.2 },
  { name: "SSIM", value: 0.89 },
  { name: "MSE", value: 12.4 },
]

export default function DashboardPage() {
  const [activeFilter, setActiveFilter] = useState("all")

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, any> = {
      "Ready": { variant: "info", icon: <Clock size={14} /> },
      "Processing": { variant: "warning", icon: <Clock size={14} /> },
      "Enhancement Complete": { variant: "success", icon: <CheckCircle size={14} /> },
      "Segmentation Complete": { variant: "success", icon: <CheckCircle size={14} /> },
      "Review Required": { variant: "error", icon: <AlertCircle size={14} /> },
    }
    return statusConfig[status] || { variant: "info", icon: <Clock size={14} /> }
  }

  return (
    <AppLayout
      topNavProps={{
        title: "MRI Intelligence Center",
        breadcrumb: [{ label: "Dashboard" }],
        status: "System Operational",
      }}
    >
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-medical-light mb-2">
              MRI Intelligence Center
            </h1>
            <p className="text-medical-slate">
              Analyze, enhance, segment, and evaluate medical MRI volumes with AI-assisted
              imaging workflows.
            </p>
          </div>

          <div className="flex gap-3">
            <Button variant="secondary">
              <Search size={16} className="mr-2" />
              Explore Studies
            </Button>
            <Button>
              <Plus size={16} className="mr-2" />
              New MRI Study
            </Button>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <MetricCard
            title="Total MRI Studies"
            value="1,248"
            description="Studies processed"
            trend={12}
            chart={{ data: [10, 15, 12, 18, 22, 25, 20] }}
            icon={<Brain size={20} />}
          />
          <MetricCard
            title="Volumes Analyzed"
            value="3,847"
            description="Total MRI volumes"
            trend={8}
            chart={{ data: [20, 25, 18, 30, 35, 40, 38] }}
            icon={<Database size={20} />}
          />
          <MetricCard
            title="Enhanced Volumes"
            value="2,156"
            description="AI enhancement applied"
            trend={15}
            chart={{ data: [15, 20, 18, 25, 30, 35, 32] }}
            variant="success"
            icon={<Zap size={20} />}
          />
          <MetricCard
            title="Segmented Volumes"
            value="1,842"
            description="ROI segmentation complete"
            trend={11}
            chart={{ data: [12, 18, 15, 22, 28, 32, 30] }}
            variant="success"
            icon={<Database size={20} />}
          />
          <MetricCard
            title="Success Rate"
            value="98.7%"
            description="Processing completion rate"
            trend={2}
            chart={{ data: [95, 96, 97, 98, 98, 99, 98.7] }}
            variant="success"
            icon={<CheckCircle size={20} />}
          />
        </div>

        {/* Workflow Visualization */}
        <WorkflowVisualization steps={workflowSteps} title="AI Analysis Workflow" />

        {/* Charts Section */}
        <div className="grid grid-cols-2 gap-6">
          {/* Activity Chart */}
          <Card className="col-span-1">
            <CardHeader>
              <CardTitle>Weekly Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(58, 69, 87, 0.3)" />
                  <XAxis stroke="#3A4557" style={{ fontSize: 12 }} />
                  <YAxis stroke="#3A4557" style={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1A2847",
                      border: "1px solid #3A4557",
                      borderRadius: "8px",
                    }}
                    labelStyle={{ color: "#E8EAEF" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="studies"
                    stroke="#0EA5E9"
                    dot={{ fill: "#0EA5E9", r: 4 }}
                    name="Studies"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Processing Metrics */}
          <Card className="col-span-1">
            <CardHeader>
              <CardTitle>Processing Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(58, 69, 87, 0.3)" />
                  <XAxis stroke="#3A4557" style={{ fontSize: 12 }} />
                  <YAxis stroke="#3A4557" style={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1A2847",
                      border: "1px solid #3A4557",
                      borderRadius: "8px",
                    }}
                    labelStyle={{ color: "#E8EAEF" }}
                  />
                  <Bar dataKey="enhanced" fill="#10B981" name="Enhanced" />
                  <Bar dataKey="segmented" fill="#0EA5E9" name="Segmented" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Active Studies */}
        <Card>
          <div className="px-6 py-4 border-b border-medical-slate flex items-center justify-between">
            <h3 className="text-lg font-semibold text-medical-light">Active Studies</h3>
            <div className="flex gap-2">
              {["all", "brain", "spine"].map((filter) => (
                <Button
                  key={filter}
                  variant={activeFilter === filter ? "primary" : "ghost"}
                  size="sm"
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter === "all" ? "All" : filter === "brain" ? "Brain MRI" : "Spine MRI"}
                </Button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-medical-slate">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-medical-slate uppercase">
                    Study ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-medical-slate uppercase">
                    MRI Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-medical-slate uppercase">
                    Modality
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-medical-slate uppercase">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-medical-slate uppercase">
                    Slices
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-medical-slate uppercase">
                    Last Updated
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-medical-slate uppercase">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockStudies.map((study, idx) => {
                  const statusConfig = getStatusBadge(study.status)
                  return (
                    <tr
                      key={idx}
                      className="border-b border-medical-slate/30 hover:bg-medical-dark/30 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-mono text-medical-accent">
                        {study.id}
                      </td>
                      <td className="px-6 py-4 text-sm text-medical-light">
                        {study.mriType}
                      </td>
                      <td className="px-6 py-4 text-sm text-medical-light">
                        {study.modality}
                      </td>
                      <td className="px-6 py-4">
                        <Badge
                          variant={statusConfig.variant as any}
                          icon={statusConfig.icon}
                        >
                          {study.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-medical-light">
                        {study.slices}
                      </td>
                      <td className="px-6 py-4 text-sm text-medical-slate">
                        {study.lastUpdated}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          title="View Details"
                        >
                          <ExternalLink size={16} />
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}
