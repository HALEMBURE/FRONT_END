"use client"

import React from "react"
import { Card, CardContent } from "../ui/Card"
import { Badge } from "../ui/Badge"
import clsx from "clsx"
import { TrendingUp, TrendingDown } from "lucide-react"

interface MetricCardProps {
  title: string
  value: string | number
  unit?: string
  description?: string
  trend?: number
  chart?: { data: number[] }
  icon?: React.ReactNode
  variant?: "default" | "success" | "warning" | "error"
}

export function MetricCard({
  title,
  value,
  unit,
  description,
  trend,
  chart,
  icon,
  variant = "default",
}: MetricCardProps) {
  const variants = {
    default: "from-medical-midnight to-medical-dark",
    success: "from-medical-success/5 to-medical-success/10",
    warning: "from-medical-warning/5 to-medical-warning/10",
    error: "from-medical-error/5 to-medical-error/10",
  }

  const trendColor = trend && trend > 0 ? "text-medical-success" : "text-medical-error"

  return (
    <Card className={clsx("bg-gradient-to-br", variants[variant])}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm text-medical-slate mb-1">{title}</p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-medical-light">{value}</span>
              {unit && <span className="text-lg text-medical-slate">{unit}</span>}
            </div>
          </div>
          {icon && <div className="text-medical-accent">{icon}</div>}
        </div>

        <div className="space-y-2">
          {description && (
            <p className="text-xs text-medical-slate">{description}</p>
          )}
          {trend !== undefined && (
            <div className="flex items-center gap-1">
              {trend > 0 ? (
                <TrendingUp size={14} className={trendColor} />
              ) : (
                <TrendingDown size={14} className={trendColor} />
              )}
              <span className={clsx("text-xs font-medium", trendColor)}>
                {trend > 0 ? "+" : ""}{trend}%
              </span>
            </div>
          )}
        </div>

        {/* Mini Chart */}
        {chart && (
          <div className="mt-4 h-8">
            <svg className="w-full h-full" viewBox="0 0 100 30">
              <polyline
                points={chart.data
                  .map((v, i) => `${(i / (chart.data.length - 1)) * 100},${30 - (v / 100) * 25}`)
                  .join(" ")}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-medical-accent opacity-50"
              />
            </svg>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
