"use client"

import React, { useState } from "react"
import { AppLayout } from "@/components/layout/AppLayout"
import { ComparisonViewer } from "@/components/medical/ComparisonViewer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Select } from "@/components/ui/Input"
import { Badge } from "@/components/ui/Badge"
import { Progress } from "@/components/ui/Progress"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs"
import {
  Brain,
  Play,
  Zap,
  Activity,
  BarChart3,
  CheckCircle,
  Clock,
} from "lucide-react"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const modelOptions = [
  { id: "unet", name: "U-Net Enhancement", params: 2.4, inference: 1.2, memory: 2048 },
  { id: "autoencoder", name: "Autoencoder", params: 3.1, inference: 1.8, memory: 3072 },
  { id: "transformer", name: "Transformer Enhancement", params: 5.2, inference: 2.4, memory: 4096 },
  { id: "ssl", name: "Self-Supervised Enhancement", params: 4.8, inference: 2.1, memory: 3840 },
]

const metricsData = [
  { metric: "PSNR", original: 28.4, enhanced: 34.2, change: "+5.8" },
  { metric: "SSIM", original: 0.72, enhanced: 0.89, change: "+0.17" },
  { metric: "MSE", original: 45.2, enhanced: 12.4, change: "-32.8" },
  { metric: "RMSE", original: 6.7, enhanced: 3.5, change: "-3.2" },
  { metric: "UQI", original: 0.68, enhanced: 0.86, change: "+0.18" },
  { metric: "FSIM", original: 0.74, enhanced: 0.91, change: "+0.17" },
  { metric: "GMSD", original: 0.32, enhanced: 0.08, change: "-0.24" },
  { metric: "VIF", original: 0.45, enhanced: 0.78, change: "+0.33" },
  { metric: "BRISQUE", original: 42.1, enhanced: 18.5, change: "-23.6" },
  { metric: "NIQE", original: 5.8, enhanced: 2.3, change: "-3.5" },
  { metric: "PIQE", original: 38.4, enhanced: 14.2, change: "-24.2" },
  { metric: "Entropy", original: 7.2, enhanced: 8.1, change: "+0.9" },
  { metric: "LPIPS", original: 0.18, enhanced: 0.05, change: "-0.13" },
]

const processingTimeline = [
  { stage: "Loading", time: 0.5, status: "complete" },
  { stage: "Preprocessing", time: 1.2, status: "complete" },
  { stage: "AI Inference", time: 2.4, status: "complete" },
  { stage: "Quality Assessment", time: 0.8, status: "complete" },
]

export default function EnhancementPage() {
  const [selectedModel, setSelectedModel] = useState("unet")
  const [isProcessing, setIsProcessing] = useState(false)
  const [processingProgress, setProcessingProgress] = useState(0)
  const [comparisonMode, setComparisonMode] = useState<"side-by-side" | "split" | "overlay">("side-by-side")

  const model = modelOptions.find((m) => m.id === selectedModel)!

  const handleEnhance = () => {
    setIsProcessing(true)
    setProcessingProgress(0)

    const interval = setInterval(() => {
      setProcessingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsProcessing(false)
          return 100
        }
        return prev + Math.random() * 25
      })
    }, 400)
  }

  return (
    <AppLayout
      topNavProps={{
        title: "AI MRI Enhancement",
        breadcrumb: [
          { label: "Dashboard", href: "/" },
          { label: "Enhancement" },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-medical-light mb-2">
            AI MRI Enhancement
          </h1>
          <p className="text-medical-slate">
            Improve MRI image quality while preserving important anatomical structures and clinically relevant information
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-12 gap-6">
          {/* Left: Configuration */}
          <div className="col-span-3 space-y-4">
            {/* Model Configuration */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Model Configuration</CardTitle>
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
                    AI Model
                  </label>
                  <Select value={selectedModel} onChange={(e) => setSelectedModel(e.target.value)}>
                    {modelOptions.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Model Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Model Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-medical-slate">Architecture</span>
                  <span className="text-medical-light font-medium">{model.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-medical-slate">Parameters</span>
                  <span className="text-medical-light font-medium">{model.params}M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-medical-slate">Inference Time</span>
                  <span className="text-medical-light font-medium">{model.inference}s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-medical-slate">GPU Memory</span>
                  <span className="text-medical-light font-medium">{model.memory}MB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-medical-slate">Device</span>
                  <Badge variant="success" icon={<CheckCircle size={12} />}>
                    GPU Available
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Inference Controls */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Inference Device</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <label className="flex items-center gap-2 p-2 rounded hover:bg-medical-dark/50 cursor-pointer">
                  <input type="radio" name="device" defaultChecked />
                  <span className="text-xs text-medical-light">GPU (NVIDIA CUDA)</span>
                </label>
                <label className="flex items-center gap-2 p-2 rounded hover:bg-medical-dark/50 cursor-pointer">
                  <input type="radio" name="device" />
                  <span className="text-xs text-medical-light">CPU</span>
                </label>
              </CardContent>
            </Card>

            {/* Processing Button */}
            <Button
              className="w-full"
              onClick={handleEnhance}
              disabled={isProcessing}
              size="lg"
            >
              {isProcessing ? (
                <>
                  <span className="h-4 w-4 animate-spin mr-2">⟳</span>
                  Enhancing...
                </>
              ) : (
                <>
                  <Zap size={16} className="mr-2" />
                  Run Enhancement
                </>
              )}
            </Button>
          </div>

          {/* Right: Comparison & Metrics */}
          <div className="col-span-9 space-y-6">
            {/* Comparison Viewer */}
            <ComparisonViewer
              mode={comparisonMode}
              onModeChange={setComparisonMode}
              title="AI MRI Enhancement Comparison"
            />

            {/* Processing Status */}
            {isProcessing && (
              <Card className="border-medical-accent/50 bg-medical-accent/5">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Activity size={16} className="animate-pulse" />
                    Processing Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {processingTimeline.map((stage, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-medical-light">{stage.stage}</span>
                        <span className="text-medical-slate">{stage.time}s</span>
                      </div>
                      <Progress value={Math.min(processingProgress, 100)} max={100} />
                    </div>
                  ))}

                  <div className="pt-3 border-t border-medical-slate/30 mt-4">
                    <div className="text-xs text-medical-slate">
                      GPU Utilization: <span className="text-medical-light font-medium">87%</span>
                    </div>
                    <div className="text-xs text-medical-slate">
                      Memory Usage: <span className="text-medical-light font-medium">2.1GB / 4.0GB</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Enhancement Quality Metrics */}
            {!isProcessing && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Enhancement Quality Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="overview">
                    <TabsList>
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="detailed">Detailed</TabsTrigger>
                      <TabsTrigger value="comparison">Comparison</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="mt-4">
                      <div className="grid grid-cols-2 gap-4">
                        {metricsData.slice(0, 4).map((m, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-lg bg-medical-dark/50 border border-medical-slate/30"
                          >
                            <p className="text-xs font-medium text-medical-light mb-1">
                              {m.metric}
                            </p>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-medical-accent font-semibold">
                                {m.enhanced}
                              </span>
                              <Badge
                                variant="success"
                                icon={<CheckCircle size={12} />}
                              >
                                {m.change}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="detailed" className="mt-4">
                      <div className="space-y-2">
                        {metricsData.map((m, idx) => (
                          <div key={idx} className="flex items-center justify-between text-xs p-2 hover:bg-medical-dark/30 rounded">
                            <span className="text-medical-light font-medium">{m.metric}</span>
                            <div className="flex items-center gap-4">
                              <span className="text-medical-slate">{m.original}</span>
                              <span className="text-medical-accent font-medium">
                                {m.enhanced}
                              </span>
                              <Badge variant="success">{m.change}</Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="comparison" className="mt-4">
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={metricsData.slice(0, 5)}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(58, 69, 87, 0.3)" />
                          <XAxis stroke="#3A4557" dataKey="metric" style={{ fontSize: 12 }} />
                          <YAxis stroke="#3A4557" style={{ fontSize: 12 }} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#1A2847",
                              border: "1px solid #3A4557",
                            }}
                          />
                          <Bar dataKey="original" fill="#3A4557" name="Original" />
                          <Bar dataKey="enhanced" fill="#0EA5E9" name="Enhanced" />
                        </BarChart>
                      </ResponsiveContainer>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            )}

            {/* Enhancement Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Enhancement Summary</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-medical-slate leading-relaxed">
                "Structural similarity improved significantly while image noise was substantially reduced. Enhancement preserves anatomical details and pathological markers. Quality enhancement score: 94.2%"
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
