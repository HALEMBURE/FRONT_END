"use client"

import React from "react"
import { AppLayout } from "@/components/layout/AppLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { MetricCard } from "@/components/medical/MetricCard"
import { Badge } from "@/components/ui/Badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import {
  Download,
  FileText,
  BarChart3,
  Zap,
  Brain,
  CheckCircle,
} from "lucide-react"

const trainingData = [
  { epoch: 1, loss: 0.8, val_loss: 0.75 },
  { epoch: 2, loss: 0.65, val_loss: 0.62 },
  { epoch: 3, loss: 0.52, val_loss: 0.51 },
  { epoch: 4, loss: 0.45, val_loss: 0.48 },
  { epoch: 5, loss: 0.38, val_loss: 0.42 },
  { epoch: 6, loss: 0.32, val_loss: 0.36 },
  { epoch: 7, loss: 0.28, val_loss: 0.32 },
  { epoch: 8, loss: 0.24, val_loss: 0.29 },
  { epoch: 9, loss: 0.21, val_loss: 0.27 },
  { epoch: 10, loss: 0.18, val_loss: 0.25 },
]

const modelComparison = [
  {
    model: "U-Net",
    accuracy: 0.92,
    dice: 0.88,
    psnr: 34.2,
    ssim: 0.89,
    latency: 1.2,
    throughput: 48,
    gpu: 2048,
    memory: 2.4,
    complexity: "2.4M",
  },
  {
    model: "Transformer",
    accuracy: 0.95,
    dice: 0.92,
    psnr: 36.8,
    ssim: 0.93,
    latency: 2.4,
    throughput: 24,
    gpu: 4096,
    memory: 5.2,
    complexity: "5.2M",
  },
  {
    model: "Attention U-Net",
    accuracy: 0.93,
    dice: 0.90,
    psnr: 35.4,
    ssim: 0.91,
    latency: 1.8,
    throughput: 32,
    gpu: 3072,
    memory: 3.8,
    complexity: "3.8M",
  },
]

const systemMetrics = [
  { component: "GPU Utilization", value: 78, unit: "%" },
  { component: "CPU Utilization", value: 42, unit: "%" },
  { component: "Memory Usage", value: 8.2, unit: "GB" },
  { component: "Inference Latency", value: 1.2, unit: "s" },
  { component: "Throughput", value: 48, unit: "volumes/hour" },
]

export default function ResultsPage() {
  return (
    <AppLayout
      topNavProps={{
        title: "Results & Evaluation",
        breadcrumb: [
          { label: "Dashboard", href: "/" },
          { label: "Results & Evaluation" },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-medical-light mb-2">
              Results & Evaluation
            </h1>
            <p className="text-medical-slate">
              Comprehensive analysis, model performance, and system metrics
            </p>
          </div>
          <Button>
            <Download size={16} className="mr-2" />
            Export Results
          </Button>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="enhancement">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="enhancement">Enhancement</TabsTrigger>
            <TabsTrigger value="segmentation">Segmentation</TabsTrigger>
            <TabsTrigger value="training">Training</TabsTrigger>
            <TabsTrigger value="comparison">Comparison</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>

          {/* Enhancement Results */}
          <TabsContent value="enhancement" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <MetricCard
                title="PSNR"
                value="34.2"
                trend={8}
                icon={<BarChart3 size={20} />}
              />
              <MetricCard
                title="SSIM"
                value="0.89"
                trend={5}
                icon={<CheckCircle size={20} />}
                variant="success"
              />
              <MetricCard
                title="MSE"
                value="12.4"
                trend={-32}
                icon={<Zap size={20} />}
              />
              <MetricCard
                title="RMSE"
                value="3.5"
                trend={-28}
                icon={<Brain size={20} />}
              />
              <MetricCard
                title="VIF"
                value="0.78"
                trend={12}
                variant="success"
                icon={<BarChart3 size={20} />}
              />
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Enhancement Quality Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={[
                      { metric: "PSNR", original: 28.4, enhanced: 34.2 },
                      { metric: "SSIM", original: 0.72, enhanced: 0.89 },
                      { metric: "UQI", original: 0.68, enhanced: 0.86 },
                      { metric: "FSIM", original: 0.74, enhanced: 0.91 },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(58, 69, 87, 0.3)" />
                    <XAxis stroke="#3A4557" dataKey="metric" />
                    <YAxis stroke="#3A4557" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1A2847",
                        border: "1px solid #3A4557",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="original" fill="#3A4557" name="Original" />
                    <Bar dataKey="enhanced" fill="#0EA5E9" name="Enhanced" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Segmentation Results */}
          <TabsContent value="segmentation" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <MetricCard
                title="Dice Score"
                value="0.92"
                trend={4}
                variant="success"
                icon={<CheckCircle size={20} />}
              />
              <MetricCard
                title="Jaccard Index"
                value="0.87"
                trend={3}
                variant="success"
                icon={<BarChart3 size={20} />}
              />
              <MetricCard
                title="Accuracy"
                value="96%"
                trend={2}
                variant="success"
                icon={<Brain size={20} />}
              />
              <MetricCard
                title="Sensitivity"
                value="0.94"
                trend={1}
                variant="success"
                icon={<Zap size={20} />}
              />
              <MetricCard
                title="F1 Score"
                value="0.92"
                trend={5}
                variant="success"
                icon={<BarChart3 size={20} />}
              />
            </div>
          </TabsContent>

          {/* Training Analytics */}
          <TabsContent value="training" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Training History</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={trainingData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(58, 69, 87, 0.3)" />
                    <XAxis stroke="#3A4557" dataKey="epoch" />
                    <YAxis stroke="#3A4557" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1A2847",
                        border: "1px solid #3A4557",
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="loss"
                      stroke="#0EA5E9"
                      name="Training Loss"
                      dot={{ fill: "#0EA5E9", r: 3 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="val_loss"
                      stroke="#10B981"
                      name="Validation Loss"
                      dot={{ fill: "#10B981", r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-xs text-medical-slate mb-1">Convergence Epoch</p>
                  <p className="text-2xl font-bold text-medical-accent">8</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-xs text-medical-slate mb-1">Overfitting Gap</p>
                  <p className="text-2xl font-bold text-medical-accent">0.07</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-xs text-medical-slate mb-1">Final Validation Loss</p>
                  <p className="text-2xl font-bold text-medical-accent">0.25</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Model Comparison */}
          <TabsContent value="comparison" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Model Performance Comparison</CardTitle>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-medical-slate">
                      <th className="px-3 py-2 text-left font-semibold text-medical-slate">
                        Model
                      </th>
                      <th className="px-3 py-2 text-center font-semibold text-medical-slate">
                        Accuracy
                      </th>
                      <th className="px-3 py-2 text-center font-semibold text-medical-slate">
                        Dice
                      </th>
                      <th className="px-3 py-2 text-center font-semibold text-medical-slate">
                        PSNR
                      </th>
                      <th className="px-3 py-2 text-center font-semibold text-medical-slate">
                        SSIM
                      </th>
                      <th className="px-3 py-2 text-center font-semibold text-medical-slate">
                        Latency (s)
                      </th>
                      <th className="px-3 py-2 text-center font-semibold text-medical-slate">
                        Throughput
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {modelComparison.map((m, idx) => (
                      <tr
                        key={idx}
                        className="border-b border-medical-slate/30 hover:bg-medical-dark/30"
                      >
                        <td className="px-3 py-3 font-medium text-medical-light">
                          {m.model}
                        </td>
                        <td className="px-3 py-3 text-center text-medical-accent">
                          {m.accuracy}
                        </td>
                        <td className="px-3 py-3 text-center text-medical-accent">
                          {m.dice}
                        </td>
                        <td className="px-3 py-3 text-center text-medical-accent">
                          {m.psnr}
                        </td>
                        <td className="px-3 py-3 text-center text-medical-accent">
                          {m.ssim}
                        </td>
                        <td className="px-3 py-3 text-center text-medical-slate">
                          {m.latency}
                        </td>
                        <td className="px-3 py-3 text-center text-medical-slate">
                          {m.throughput}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* System Performance */}
          <TabsContent value="system" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {systemMetrics.map((m, idx) => (
                <Card key={idx}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-xs text-medical-slate">{m.component}</p>
                      <span className="text-sm font-bold text-medical-accent">
                        {m.value}{m.unit}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-medical-slate/30 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-accent"
                        style={{ width: `${Math.min(m.value, 100)}%` }}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}
