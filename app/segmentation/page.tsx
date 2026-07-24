"use client"

import React, { useState } from "react"
import { AppLayout } from "@/components/layout/AppLayout"
import { MRIViewer } from "@/components/medical/MRIViewer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Select } from "@/components/ui/Input"
import { Badge } from "@/components/ui/Badge"
import { Progress } from "@/components/ui/Progress"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs"
import { MetricCard } from "@/components/medical/MetricCard"
import {
  Database,
  Play,
  Activity,
  BarChart3,
  CheckCircle,
  Clock,
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts"

const brainROIClasses = [
  { name: "Tumor", color: "#EF4444", enabled: true },
  { name: "Edema", color: "#F59E0B", enabled: true },
  { name: "Lesion", color: "#10B981", enabled: false },
  { name: "CSF", color: "#0EA5E9", enabled: true },
  { name: "Grey Matter", color: "#8B5CF6", enabled: true },
  { name: "White Matter", color: "#BFDBFE", enabled: true },
]

const performanceMetrics = [
  { metric: "Dice Score", value: 0.92, unit: "" },
  { metric: "Jaccard Index", value: 0.87, unit: "" },
  { metric: "Accuracy", value: 0.96, unit: "%" },
  { metric: "Sensitivity", value: 0.94, unit: "" },
  { metric: "Specificity", value: 0.98, unit: "" },
  { metric: "Precision", value: 0.91, unit: "" },
  { metric: "F1 Score", value: 0.92, unit: "" },
  { metric: "Hausdorff Distance", value: 2.4, unit: "mm" },
  { metric: "Avg Surface Distance", value: 1.8, unit: "mm" },
  { metric: "Relative Volume Error", value: 3.2, unit: "%" },
]

const confidenceData = [
  { confidence: "90-100%", count: 145, color: "#10B981" },
  { confidence: "80-90%", count: 89, color: "#0EA5E9" },
  { confidence: "70-80%", count: 34, color: "#F59E0B" },
  { confidence: "<70%", count: 12, color: "#EF4444" },
]

export default function SegmentationPage() {
  const [selectedModel, setSelectedModel] = useState("2d-unet")
  const [isProcessing, setIsProcessing] = useState(false)
  const [processingProgress, setProcessingProgress] = useState(0)

  const handleSegment = () => {
    setIsProcessing(true)
    setProcessingProgress(0)

    const interval = setInterval(() => {
      setProcessingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsProcessing(false)
          return 100
        }
        return prev + Math.random() * 20
      })
    }, 500)
  }

  return (
    <AppLayout
      topNavProps={{
        title: "ROI Segmentation",
        breadcrumb: [
          { label: "Dashboard", href: "/" },
          { label: "Segmentation" },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-medical-light mb-2">
            Region of Interest Segmentation
          </h1>
          <p className="text-medical-slate">
            Identify and visualize clinically relevant anatomical or pathological regions within MRI volumes
          </p>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-12 gap-6">
          {/* Left: Configuration */}
          <div className="col-span-3 space-y-4">
            {/* Model Configuration */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-medical-light mb-2">
                    MRI Type
                  </label>
                  <Select>
                    <option>Brain MRI</option>
                    <option>Spine MRI</option>
                  </Select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-medical-light mb-2">
                    Modality
                  </label>
                  <Select>
                    <option>T1</option>
                    <option>T1c</option>
                    <option>T2</option>
                    <option>FLAIR</option>
                  </Select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-medical-light mb-2">
                    Study
                  </label>
                  <Select>
                    <option>STU-2024-001</option>
                    <option>STU-2024-002</option>
                  </Select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-medical-light mb-2">
                    Segmentation Model
                  </label>
                  <Select value={selectedModel} onChange={(e) => setSelectedModel(e.target.value)}>
                    <option value="2d-unet">2D U-Net</option>
                    <option value="3d-unet">3D U-Net</option>
                    <option value="attention">Attention U-Net</option>
                    <option value="ssl">Self-Supervised</option>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* ROI Classes */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">ROI Classes (Brain)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {brainROIClasses.map((roi, idx) => (
                  <label
                    key={idx}
                    className="flex items-center gap-3 p-2 rounded hover:bg-medical-dark/50 cursor-pointer"
                  >
                    <input type="checkbox" defaultChecked={roi.enabled} />
                    <div
                      className="w-3 h-3 rounded"
                      style={{ backgroundColor: roi.color }}
                    />
                    <span className="text-xs text-medical-light">{roi.name}</span>
                  </label>
                ))}
              </CardContent>
            </Card>

            {/* Action Button */}
            <Button
              className="w-full"
              onClick={handleSegment}
              disabled={isProcessing}
              size="lg"
            >
              {isProcessing ? (
                <>
                  <span className="h-4 w-4 animate-spin mr-2">⟳</span>
                  Segmenting...
                </>
              ) : (
                <>
                  <Play size={16} className="mr-2" />
                  Run Segmentation
                </>
              )}
            </Button>
          </div>

          {/* Center: MRI Viewer */}
          <div className="col-span-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Original MRI</CardTitle>
              </CardHeader>
              <CardContent>
                <MRIViewer title="Original MRI" sliceCount={148} />
              </CardContent>
            </Card>
          </div>

          {/* Right: Segmentation & Overlay */}
          <div className="col-span-6 space-y-4">
            {/* Segmentation Modes */}
            <Tabs defaultValue="mask">
              <TabsList>
                <TabsTrigger value="mask">Segmentation Mask</TabsTrigger>
                <TabsTrigger value="overlay">MRI + Overlay</TabsTrigger>
                <TabsTrigger value="volume">Volume Preview</TabsTrigger>
              </TabsList>

              <TabsContent value="mask" className="mt-4">
                <Card>
                  <CardContent className="p-4">
                    <MRIViewer
                      title="Segmentation Mask"
                      sliceCount={148}
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="overlay" className="mt-4">
                <Card>
                  <CardContent className="p-4">
                    <MRIViewer
                      title="MRI + ROI Overlay"
                      sliceCount={148}
                    />
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {brainROIClasses.filter(r => r.enabled).map((roi, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs">
                          <div
                            className="w-3 h-3 rounded"
                            style={{ backgroundColor: roi.color }}
                          />
                          <span className="text-medical-light">{roi.name}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="volume" className="mt-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="h-96 rounded-lg bg-gradient-to-br from-medical-accent/10 to-medical-accent/20 flex items-center justify-center">
                      <div className="text-center">
                        <BarChart3 size={32} className="mx-auto mb-2 text-medical-accent/40" />
                        <p className="text-xs text-medical-slate">
                          3D Volume Visualization
                        </p>
                        <p className="text-xs text-medical-slate mt-1">
                          WebGL volume rendering ready
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Processing Status */}
            {isProcessing && (
              <Card className="border-medical-accent/50 bg-medical-accent/5">
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-medical-light">
                      Segmentation Processing
                    </p>
                    <Progress
                      value={processingProgress}
                      max={100}
                      showLabel
                      variant="default"
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Performance Metrics */}
            {!isProcessing && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Segmentation Performance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    {performanceMetrics.slice(0, 6).map((m, idx) => (
                      <div key={idx} className="p-2 bg-medical-dark/50 rounded">
                        <p className="text-xs text-medical-slate">{m.metric}</p>
                        <p className="text-sm font-semibold text-medical-accent">
                          {m.value}{m.unit}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Confidence Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Segmentation Confidence</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={confidenceData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {confidenceData.map((entry, idx) => (
                        <Cell key={`cell-${idx}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1A2847",
                        border: "1px solid #3A4557",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
