"use client"

import React from "react"
import clsx from "clsx"

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "bordered"
  hover?: boolean
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    { variant = "default", hover = false, className, children, ...props },
    ref
  ) => {
    const variants = {
      default:
        "rounded-lg bg-medical-dark border border-medical-slate shadow-medical",
      elevated:
        "rounded-lg bg-gradient-to-br from-medical-midnight to-medical-dark border border-medical-slate/50 shadow-medical-lg",
      bordered:
        "rounded-lg bg-transparent border-2 border-medical-slate shadow-none",
    }

    return (
      <div
        ref={ref}
        className={clsx(
          variants[variant],
          hover && "transition-all duration-200 hover:shadow-medical-lg",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = "Card"

export const CardHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={clsx("px-6 py-4 border-b border-medical-slate", className)} {...props} />
)

export const CardTitle = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={clsx("text-lg font-semibold text-medical-light", className)} {...props} />
)

export const CardDescription = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p
    className={clsx("text-sm text-medical-slate mt-1", className)}
    {...props}
  />
)

export const CardContent = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={clsx("p-6", className)} {...props} />
)

export const CardFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={clsx("px-6 py-4 border-t border-medical-slate", className)}
    {...props}
  />
)
