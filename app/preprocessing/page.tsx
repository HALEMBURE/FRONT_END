"use client"

import React, { useState } from "react"
import { AppLayout } from "@/components/layout/AppLayout"
import { MRIViewer } from "@/components/medical/MRIViewer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Select, Input } from "@/components/ui/Input"
import { Badge } from "@/components/ui/Badge"
import { Progress } from "@/components/ui/Progress"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs"
import {
  Zap,
  Settings,
  Play,
  RotateCcw,
  Eye,
  ChevronRight,
  CheckCircle,
} from "lucide-react"
import clsx from "clsx"

const preprocessingOperations = [
  { id: "resize", label: "Resize", description: "Adjust image dimensions", enabled: true },
  { id: "rescale", label: "Rescale", description: "Adjust voxel spacing", enabled: true },
  { id: "normalize", label: "Normalize", description: "Normalize intensity values", enabled: true },
  { id: "denoising", label: "Denoising", description: "Apply noise reduction", enabled: false },
  { id: "artifact", label: "Artifact Reduction", description: "Remove imaging artifacts", enabled: false },
  { id: "contrast", label: "Contrast Enhancement", description: "Enhance image contrast", enabled: true },
  { id: "histogram", label: "Histogram Equalization", description: "Equalize histogram", enabled: false },
  { id: "adaptive", label: "Adaptive Histogram", description: "CLAHE processing", enabled: false },
  { id: "augmentation", label: "Data Augmentation", description: "Generate augmented samples", enabled: false },
]

export default function PreprocessingPage() {
  const [selectedSlice, setSelectedSlice] = useState(60)
  const [selectedOps, setSelectedOps] = useState(
    preprocessingOperations.filter(op => op.enabled).map(op => op.id)
  )
  const [isProcessing, setIsProcessing] = useState(false)
  const [processingProgress, setProcessingProgress] = useState(0)

  const toggleOperation = (opId: string) => {
    setSelectedOps((prev) =>
      prev.includes(opId) ? prev.filter((id) => id !== opId) : [...prev, opId]
    )
  }

  const handleRunPreprocessing = () => {
    setIsProcessing(true)
    setProcessingProgress(0)

    const interval = setInterval(() => {
      setProcessingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsProcessing(false)
          return 100
        }
        return prev + Math.random() * 30
      })
    }, 500)
  }

  return (
    <AppLayout
      topNavProps={{
        title: "MRI Preprocessing",
        breadcrumb: [
          { label: "Dashboard", href: "/" },
          { label: "Preprocessing" },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-medical-light mb-2">
            MRI Preprocessing
          </h1>
          <p className="text-medical-slate">
            Configure and apply preprocessing operations to MRI volumes
          </p>
        </div>

        {/* Main Layout: 3 Columns */}
        <div className="grid grid-cols-12 gap-6">
          {/* Left: Configuration */}
          <div className="col-span-3 space-y-4">
            {/* Study Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Select label="MRI Type">
                  <option>Brain MRI</option>
                  <option>Spine MRI</option>
                </Select>

                <Select label="Modality">
                  <option>T1</option>
                  <option>T1c</option>
                  <option>T2</option>
                  <option>FLAIR</option>
                </Select>

                <Select label="Study">
                  <option>STU-2024-001</option>
                  <option>STU-2024-002</option>
                </Select>

                <Select label="Slice">
                  <option>Automatic</option>
                  <option>Manual</option>
                </Select>
              </CardContent>
            </Card>

            {/* Operations */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Operations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {preprocessingOperations.map((op) => (
                  <label
                    key={op.id}
                    className="flex items-start gap-3 p-2 rounded hover:bg-medical-dark/50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedOps.includes(op.id)}
                      onChange={() => toggleOperation(op.id)}
                      className="mt-1"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-medical-light">
                        {op.label}
                      </p>
                      <p className="text-xs text-medical-slate">
                        {op.description}
                      </p>
                    </div>
                  </label>
                ))}
              </CardContent>
            </Card>

            {/* Advanced Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings size={16} />
                  Advanced Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-medical-slate">
                <details className="space-y-2">
                  <summary className="font-medium cursor-pointer hover:text-medical-light">
                    Target Dimensions
                  </summary>
                  <div className="ml-4 space-y-2">
                    <Input placeholder="Width: 512" />
                    <Input placeholder="Height: 512" />
                    <Input placeholder="Depth: 150" />
                  </div>
                </details>
              </CardContent>
            </Card>
          </div>

          {/* Center: MRI Viewer */}
          <div className="col-span-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Original MRI</CardTitle>
              </CardHeader>
              <CardContent>
                <MRIViewer
                  title="Original MRI Volume"
                  sliceCount={148}
                  currentSlice={selectedSlice}
                  onSliceChange={setSelectedSlice}
                />
              </CardContent>
            </Card>
          </div>

          {/* Right: Preview & Results */}
          <div className="col-span-5 space-y-4">
            {/* Processed Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Processed MRI</CardTitle>
              </CardHeader>
              <CardContent>
                <MRIViewer
                  title="Processed MRI Volume"
                  sliceCount={148}
                  currentSlice={selectedSlice}
                />
              </CardContent>
            </Card>

            {/* Before/After Comparison */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Property Changes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-medical-slate">Contrast</span>
                    <span className="text-xs text-medical-accent font-medium">
                      +12%
                    </span>
                  </div>
                  <Progress value={68} max={100} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-medical-slate">Sharpness</span>
                    <span className="text-xs text-medical-success font-medium">
                      +8%
                    </span>
                  </div>
                  <Progress value={76} max={100} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-medical-slate">Noise</span>
                    <span className="text-xs text-medical-warning font-medium">
                      -24%
                    </span>
                  </div>
                  <Progress value={24} max={100} />
                </div>
              </CardContent>
            </Card>

            {/* Processing Status */}
            {isProcessing && (
              <Card className="border-medical-accent/50 bg-medical-accent/5">
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-medical-light">
                      Processing...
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

            {/* Action Button */}
            <Button
              className="w-full"
              onClick={handleRunPreprocessing}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <span className="h-4 w-4 animate-spin mr-2">⟳</span>
                  Processing...
                </>
              ) : (
                <>
                  <Play size={16} className="mr-2" />
                  Run Preprocessing
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
