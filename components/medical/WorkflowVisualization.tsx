"use client"

import React from "react"
import { Card, CardContent } from "../ui/Card"
import { Badge, StatusDot } from "../ui/Badge"
import clsx from "clsx"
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
} from "lucide-react"

interface WorkflowStep {
  id: string
  title: string
  description?: string
  icon: React.ReactNode
  status: "completed" | "processing" | "pending" | "error"
  processingTime?: string
  progress?: number
}

interface WorkflowVisualizationProps {
  steps: WorkflowStep[]
  title?: string
}

export function WorkflowVisualization({
  steps,
  title = "AI Analysis Workflow",
}: WorkflowVisualizationProps) {
  const statusConfig = {
    completed: {
      badge: "success",
      icon: <CheckCircle size={16} />,
      label: "Complete",
    },
    processing: {
      badge: "warning",
      icon: <Clock size={16} />,
      label: "Processing",
    },
    pending: {
      badge: "info",
      icon: <Clock size={16} />,
      label: "Pending",
    },
    error: {
      badge: "error",
      icon: <AlertCircle size={16} />,
      label: "Error",
    },
  }

  return (
    <Card className="col-span-full">
      <div className="px-6 py-4 border-b border-medical-slate">
        <h3 className="text-lg font-semibold text-medical-light">{title}</h3>
      </div>

      <CardContent className="p-6">
        <div className="space-y-4">
          {steps.map((step, idx) => {
            const config = statusConfig[step.status]
            const isLastStep = idx === steps.length - 1

            return (
              <div key={step.id} className="flex gap-4">
                {/* Step Column */}
                <div className="flex flex-col items-center">
                  {/* Icon */}
                  <div
                    className={clsx(
                      "w-12 h-12 rounded-lg flex items-center justify-center border-2",
                      step.status === "completed"
                        ? "bg-medical-success/10 border-medical-success text-medical-success"
                        : step.status === "processing"
                          ? "bg-medical-warning/10 border-medical-warning text-medical-warning animate-pulse"
                          : step.status === "error"
                            ? "bg-medical-error/10 border-medical-error text-medical-error"
                            : "bg-medical-slate/10 border-medical-slate text-medical-slate"
                    )}
                  >
                    {step.icon}
                  </div>

                  {/* Connector */}
                  {!isLastStep && (
                    <div
                      className={clsx(
                        "w-1 h-8 mt-2",
                        step.status === "completed"
                          ? "bg-gradient-accent"
                          : step.status === "processing"
                            ? "bg-medical-warning/50"
                            : "bg-medical-slate/30"
                      )}
                    />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pt-1">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <h4 className="text-sm font-semibold text-medical-light">
                        {step.title}
                      </h4>
                      {step.description && (
                        <p className="text-xs text-medical-slate mt-0.5">
                          {step.description}
                        </p>
                      )}
                    </div>

                    <Badge
                      variant={
                        config.badge as "success" | "warning" | "error" | "info"
                      }
                      icon={config.icon}
                    >
                      {config.label}
                    </Badge>
                  </div>

                  {/* Progress Bar & Time */}
                  {(step.progress !== undefined || step.processingTime) && (
                    <div className="mt-2 space-y-1">
                      {step.progress !== undefined && (
                        <div className="w-full h-1 bg-medical-slate/20 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-accent transition-all duration-300"
                            style={{ width: `${step.progress}%` }}
                          />
                        </div>
                      )}
                      {step.processingTime && (
                        <p className="text-xs text-medical-slate">
                          ⏱ {step.processingTime}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

