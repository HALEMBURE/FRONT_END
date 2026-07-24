"use client"

import React from "react"
import clsx from "clsx"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: React.ReactNode
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className, ...props }, ref) => (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-medical-light mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-medical-slate">
            {icon}
          </div>
        )}
        <input
          ref={ref}
          className={clsx(
            "w-full px-4 py-2 rounded-lg bg-medical-dark border border-medical-slate text-medical-light placeholder-medical-slate focus:outline-none focus:border-medical-accent focus:ring-2 focus:ring-medical-accent/20 transition-all duration-200",
            icon && "pl-10",
            error && "border-medical-error focus:border-medical-error focus:ring-medical-error/20",
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-sm text-medical-error">{error}</p>}
    </div>
  )
)

Input.displayName = "Input"

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement> & {
    label?: string
    error?: string
  }
>(({ label, error, className, ...props }, ref) => (
  <div className="w-full">
    {label && (
      <label className="block text-sm font-medium text-medical-light mb-2">
        {label}
      </label>
    )}
    <select
      ref={ref}
      className={clsx(
        "w-full px-4 py-2 rounded-lg bg-medical-dark border border-medical-slate text-medical-light focus:outline-none focus:border-medical-accent focus:ring-2 focus:ring-medical-accent/20 transition-all duration-200 appearance-none bg-no-repeat bg-right pr-10",
        "bg-image: url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 viewBox=%220 0 12 8%22><path fill=%22%233A4557%22 d=%22M0 0l6 8 6-8z%22/></svg>');",
        error && "border-medical-error focus:border-medical-error focus:ring-medical-error/20",
        className
      )}
      {...props}
    />
    {error && <p className="mt-1 text-sm text-medical-error">{error}</p>}
  </div>
))

Select.displayName = "Select"

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, ...props }, ref) => (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-medical-light mb-2">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        className={clsx(
          "w-full px-4 py-2 rounded-lg bg-medical-dark border border-medical-slate text-medical-light placeholder-medical-slate focus:outline-none focus:border-medical-accent focus:ring-2 focus:ring-medical-accent/20 transition-all duration-200 resize-none",
          error && "border-medical-error focus:border-medical-error focus:ring-medical-error/20",
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-medical-error">{error}</p>}
    </div>
  )
)

Textarea.displayName = "Textarea"
