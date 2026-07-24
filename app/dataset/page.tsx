"use client"

import React, { useState } from "react"
import { AppLayout } from "@/components/layout/AppLayout"
import { MetricCard } from "@/components/medical/MetricCard"
import { MRIViewer } from "@/components/medical/MRIViewer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Select, Input } from "@/components/ui/Input"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs"
import {
  BarChart3,
  PieChart,
  Activity,
  Zap,
  Database,
  Grid3X3,
} from "lucide-react"
import {
  LineChart,
  Line,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const dataDistribution = [
  { name: "Normal", value: 412, color: "#10B981" },
  { name: "Pathological", value: 388, color: "#0EA5E9" },
]

const resolutionData = [
  { resolution: "256x256", count: 120 },
  { resolution: "512x512", count: 456 },
  { resolution: "1024x1024", count: 224 },
]

const modalityData = [
  { modality: "T1", count: 245 },
  { modality: "T1c", count: 198 },
  { modality: "T2", count: 176 },
  { modality: "FLAIR", count: 181 },
]

const sampleMRIs = [
  { id: "SAM-001", studyId: "STU-2024-001", modality: "T1c", status: "Normal", slices: 148, resolution: "512x512" },
  { id: "SAM-002", studyId: "STU-2024-002", modality: "T2", status: "Pathological", slices: 96, resolution: "256x256" },
  { id: "SAM-003", studyId: "STU-2024-003", modality: "FLAIR", status: "Normal", slices: 160, resolution: "512x512" },
  { id: "SAM-004", studyId: "STU-2024-001", modality: "T1", status: "Pathological", slices: 140, resolution: "512x512" },
]

export default function DatasetPage() {
  const [selectedMRI, setSelectedMRI] = useState<typeof sampleMRIs[0] | null>(null)

  return (
    <AppLayout
      topNavProps={{
        title: "Dataset Explorer",
        breadcrumb: [
          { label: "Dashboard", href: "/" },
          { label: "Dataset Explorer" },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-medical-light mb-2">
            Dataset Explorer
          </h1>
          <p className="text-medical-slate">
            Advanced analysis and visualization of your MRI dataset
          </p>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Select label="Dataset">
                <option>Select Dataset...</option>
              </Select>
              <Select label="MRI Type">
                <option>All Types</option>
                <option>Brain MRI</option>
                <option>Spine MRI</option>
              </Select>
              <Select label="Modality">
                <option>All Modalities</option>
                <option>T1</option>
                <option>T2</option>
                <option>FLAIR</option>
              </Select>
              <Select label="Sample Category">
                <option>All Categories</option>
                <option>Normal</option>
                <option>Pathological</option>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="overview">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="samples">Samples</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <MetricCard
                title="Total Samples"
                value="800"
                description="MRI samples in dataset"
                icon={<Database size={20} />}
              />
              <MetricCard
                title="Dataset Size"
                value="156"
                unit="GB"
                description="Total data volume"
                icon={<Activity size={20} />}
              />
              <MetricCard
                title="Avg Resolution"
                value="512x512"
                description="Average slice resolution"
                icon={<BarChart3 size={20} />}
              />
              <MetricCard
                title="Data Quality"
                value="94.2%"
                description="Quality score"
                trend={5}
                variant="success"
                icon={<Zap size={20} />}
              />
            </div>

            {/* Distribution Charts */}
            <div className="grid grid-cols-2 gap-6">
              {/* Normal vs Pathological */}
              <Card>
                <CardHeader>
                  <CardTitle>Sample Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <RechartsPieChart>
                      <Pie
                        data={dataDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {dataDistribution.map((entry, idx) => (
                          <Cell key={`cell-${idx}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1A2847",
                          border: "1px solid #3A4557",
                        }}
                      />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Resolution Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Resolution Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={resolutionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(58, 69, 87, 0.3)" />
                      <XAxis stroke="#3A4557" style={{ fontSize: 12 }} />
                      <YAxis stroke="#3A4557" style={{ fontSize: 12 }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1A2847",
                          border: "1px solid #3A4557",
                        }}
                      />
                      <Bar dataKey="count" fill="#0EA5E9" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Samples Tab */}
          <TabsContent value="samples" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Sample Grid */}
              <Card className="col-span-full">
                <CardHeader>
                  <CardTitle>MRI Samples</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {sampleMRIs.map((mri) => (
                      <button
                        key={mri.id}
                        onClick={() => setSelectedMRI(mri)}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          selectedMRI?.id === mri.id
                            ? "border-medical-accent bg-medical-accent/10"
                            : "border-medical-slate hover:border-medical-accent/50"
                        }`}
                      >
                        {/* MRI Preview */}
                        <div
                          className="w-full h-32 rounded bg-gradient-to-br from-medical-accent/10 to-medical-accent/20 mb-3 flex items-center justify-center"
                          style={{
                            backgroundImage: `linear-gradient(135deg, rgba(14, 165, 233, 0.1) 0%, rgba(14, 165, 233, 0.2) 100%)`,
                          }}
                        >
                          <span className="text-2xl font-bold text-medical-accent/40">
                            MRI
                          </span>
                        </div>

                        <div className="text-left space-y-1">
                          <p className="text-xs font-mono text-medical-accent">
                            {mri.id}
                          </p>
                          <p className="text-xs text-medical-light font-medium">
                            {mri.modality}
                          </p>
                          <Badge
                            variant={
                              mri.status === "Normal" ? "success" : "info"
                            }
                          >
                            {mri.status}
                          </Badge>
                          <p className="text-xs text-medical-slate mt-2">
                            {mri.slices} slices · {mri.resolution}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Selected Sample Details */}
              {selectedMRI && (
                <Card className="col-span-full">
                  <CardHeader>
                    <CardTitle>Sample Details: {selectedMRI.id}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <MRIViewer
                      title={`${selectedMRI.modality} - ${selectedMRI.id}`}
                      sliceCount={selectedMRI.slices}
                    />
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Modality Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={modalityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(58, 69, 87, 0.3)" />
                    <XAxis stroke="#3A4557" dataKey="modality" />
                    <YAxis stroke="#3A4557" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1A2847",
                        border: "1px solid #3A4557",
                      }}
                    />
                    <Bar dataKey="count" fill="#0EA5E9" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}

