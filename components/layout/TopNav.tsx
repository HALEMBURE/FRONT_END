"use client"

import React, { useState } from "react"
import { Search, Bell, ChevronDown, Command } from "lucide-react"
import clsx from "clsx"
import { Input } from "../ui/Input"

interface TopNavProps {
  breadcrumb?: { label: string; href?: string }[]
  title?: string
  status?: string
  onSearch?: (query: string) => void
}

export function TopNav({
  breadcrumb,
  title,
  status,
  onSearch,
}: TopNavProps) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault()
        setSearchOpen(!searchOpen)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [searchOpen])

  return (
    <header className="fixed top-0 left-64 right-0 h-16 bg-gradient-to-r from-medical-midnight to-medical-dark border-b border-medical-slate z-30">
      <div className="h-full px-8 flex items-center justify-between">
        {/* Left: Breadcrumb & Title */}
        <div className="flex-1 min-w-0">
          {breadcrumb && (
            <div className="flex items-center gap-2 mb-1 text-xs text-medical-slate">
              {breadcrumb.map((item, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && <span>/</span>}
                  <span className={idx === breadcrumb.length - 1 ? "text-medical-accent" : ""}>
                    {item.label}
                  </span>
                </React.Fragment>
              ))}
            </div>
          )}
          {title && <h1 className="text-lg font-semibold text-medical-light">{title}</h1>}
        </div>

        {/* Center: Search */}
        <div className="flex-1 max-w-sm mx-4">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-medical-slate" />
            <input
              type="text"
              placeholder="Search studies, datasets, or samples..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                onSearch?.(e.target.value)
              }}
              className="w-full pl-9 pr-12 py-2 rounded-lg bg-medical-dark border border-medical-slate text-medical-light placeholder-medical-slate text-sm focus:outline-none focus:border-medical-accent focus:ring-2 focus:ring-medical-accent/20"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-medical-slate flex items-center gap-1 pointer-events-none">
              <Command size={12} />
              K
            </kbd>
          </div>
        </div>

        {/* Right: Status, Notifications, Profile */}
        <div className="flex items-center gap-4">
          {status && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-medical-slate">{status}</span>
              <div className="w-2 h-2 rounded-full bg-medical-success animate-pulse" />
            </div>
          )}

          {/* Notifications */}
          <button className="relative p-2 hover:bg-medical-dark rounded-lg transition-colors">
            <Bell size={18} className="text-medical-slate hover:text-medical-light" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-medical-warning rounded-full" />
          </button>

          {/* Profile Dropdown */}
          <button className="flex items-center gap-2 px-3 py-2 hover:bg-medical-dark rounded-lg transition-colors">
            <div className="w-8 h-8 rounded-full bg-gradient-accent flex items-center justify-center text-sm font-semibold text-white">
              DR
            </div>
            <span className="text-sm text-medical-light">Dr. AI</span>
            <ChevronDown size={16} className="text-medical-slate" />
          </button>
        </div>
      </div>
    </header>
  )
}
