"use client"

import React from "react"
import clsx from "clsx"

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "success" | "warning" | "error" | "info" | "neutral"
  icon?: React.ReactNode
}

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  (
    {
      variant = "info",
      icon,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const variants = {
      success: "bg-medical-success/10 text-medical-success",
      warning: "bg-medical-warning/10 text-medical-warning",
      error: "bg-medical-error/10 text-medical-error",
      info: "bg-medical-accent/10 text-medical-accent",
      neutral: "bg-medical-slate/20 text-medical-slate",
    }

    return (
      <div
        ref={ref}
        className={clsx(
          "inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium",
          variants[variant],
          className
        )}
        {...props}
      >
        {icon}
        {children}
      </div>
    )
  }
)

Badge.displayName = "Badge"

export const StatusDot = ({ status }: { status: "active" | "warning" | "inactive" }) => {
  const statuses = {
    active: "bg-medical-success animate-pulse",
    warning: "bg-medical-warning animate-pulse-slow",
    inactive: "bg-medical-slate",
  }

  return <span className={clsx("h-3 w-3 rounded-full", statuses[status])} />
}
