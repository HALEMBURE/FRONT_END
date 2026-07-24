"use client"

import React from "react"
import clsx from "clsx"

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger"
  size?: "sm" | "md" | "lg"
  isLoading?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles = "font-medium rounded-lg transition-all duration-200"

    const variants = {
      primary:
        "bg-gradient-accent text-white shadow-medical hover:shadow-medical-lg hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
      secondary:
        "bg-medical-dark text-medical-light border border-medical-slate hover:border-medical-accent shadow-medical disabled:opacity-50",
      ghost:
        "text-medical-light hover:bg-medical-dark disabled:opacity-50 disabled:cursor-not-allowed",
      danger:
        "bg-medical-error/20 text-medical-error border border-medical-error hover:bg-medical-error/30 disabled:opacity-50",
    }

    const sizes = {
      sm: "px-3 py-1 text-sm",
      md: "px-4 py-2 text-base",
      lg: "px-6 py-3 text-lg",
    }

    return (
      <button
        ref={ref}
        disabled={isLoading || disabled}
        className={clsx(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        <span className="flex items-center justify-center gap-2">
          {isLoading && (
            <svg
              className="h-4 w-4 animate-spin"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="2"
                opacity="0.25"
              />
              <path
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          )}
          {children}
        </span>
      </button>
    )
  }
)

Button.displayName = "Button"
