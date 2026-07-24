"use client"

import React from "react"
import clsx from "clsx"

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  label?: string
  showLabel?: boolean
  variant?: "default" | "success" | "warning" | "error"
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      value,
      max = 100,
      label,
      showLabel = true,
      variant = "default",
      className,
      ...props
    },
    ref
  ) => {
    const percentage = Math.min((value / max) * 100, 100)

    const variants = {
      default: "bg-gradient-accent",
      success: "bg-medical-success",
      warning: "bg-medical-warning",
      error: "bg-medical-error",
    }

    return (
      <div ref={ref} className={clsx("w-full", className)} {...props}>
        {(label || showLabel) && (
          <div className="flex justify-between items-center mb-2">
            {label && <span className="text-sm font-medium text-medical-light">{label}</span>}
            {showLabel && (
              <span className="text-sm text-medical-slate">{Math.round(percentage)}%</span>
            )}
          </div>
        )}
        <div className="w-full h-2 rounded-full bg-medical-slate/30 overflow-hidden">
          <div
            className={clsx("h-full rounded-full transition-all duration-300", variants[variant])}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    )
  }
)

Progress.displayName = "Progress"

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  count?: number
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ count = 1, className, ...props }, ref) => (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          ref={i === 0 ? ref : null}
          className={clsx(
            "h-4 bg-medical-slate/20 rounded-lg mb-2 animate-shimmer",
            "bg-gradient-to-r from-medical-slate/20 via-medical-slate/40 to-medical-slate/20",
            "bg-[length:1000px_100%]",
            className
          )}
          {...props}
        />
      ))}
    </>
  )
)

Skeleton.displayName = "Skeleton"

export function Separator({ className }: { className?: string }) {
  return <div className={clsx("h-px bg-medical-slate/30", className)} />
}
