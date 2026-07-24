"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import clsx from "clsx"
import {
  LayoutDashboard,
  Database,
  Zap,
  BarChart3,
  Brain,
  Settings,
  Activity,
  Cpu,
  Wifi,
} from "lucide-react"
import { StatusDot } from "../ui/Badge"

interface NavItem {
  label: string
  icon: React.ReactNode
  href: string
  badge?: string
}

export function Sidebar() {
  const pathname = usePathname()

  const navGroups: { title: string; items: NavItem[] }[] = [
    {
      title: "WORKSPACE",
      items: [
        { label: "Dashboard", icon: <LayoutDashboard size={20} />, href: "/" },
        { label: "MRI Studies", icon: <Brain size={20} />, href: "/studies" },
        {
          label: "Dataset Explorer",
          icon: <Database size={20} />,
          href: "/dataset",
        },
      ],
    },
    {
      title: "AI ANALYSIS",
      items: [
        {
          label: "Preprocessing",
          icon: <Zap size={20} />,
          href: "/preprocessing",
        },
        {
          label: "MRI Enhancement",
          icon: <Activity size={20} />,
          href: "/enhancement",
        },
        {
          label: "ROI Segmentation",
          icon: <Database size={20} />,
          href: "/segmentation",
        },
      ],
    },
    {
      title: "INSIGHTS",
      items: [
        {
          label: "Results & Evaluation",
          icon: <BarChart3 size={20} />,
          href: "/results",
        },
        {
          label: "Model Performance",
          icon: <Cpu size={20} />,
          href: "/performance",
        },
        { label: "Reports", icon: <BarChart3 size={20} />, href: "/reports" },
      ],
    },
    {
      title: "SYSTEM",
      items: [{ label: "Settings", icon: <Settings size={20} />, href: "/settings" }],
    },
  ]

  const isActive = (href: string) => {
    if (href === "/" && pathname === "/") return true
    if (href !== "/" && pathname.startsWith(href)) return true
    return false
  }

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-medical-midnight to-medical-dark border-r border-medical-slate overflow-y-auto">
      {/* Logo Section */}
      <div className="p-6 border-b border-medical-slate/30">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-accent flex items-center justify-center">
            <Brain size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-medical-light">MedVision</h1>
            <p className="text-xs text-medical-slate">AI Medical Imaging</p>
          </div>
        </div>
      </div>

      {/* Navigation Groups */}
      <nav className="p-4 space-y-6">
        {navGroups.map((group, idx) => (
          <div key={idx}>
            <p className="text-xs font-semibold text-medical-slate uppercase tracking-wider mb-3">
              {group.title}
            </p>
            <ul className="space-y-2">
              {group.items.map((item, itemIdx) => (
                <li key={itemIdx}>
                  <Link
                    href={item.href}
                    className={clsx(
                      "flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                      isActive(item.href)
                        ? "bg-medical-accent/20 text-medical-accent border border-medical-accent/30"
                        : "text-medical-slate hover:text-medical-light hover:bg-medical-dark/50"
                    )}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="ml-auto text-xs px-2 py-0.5 bg-medical-accent/20 text-medical-accent rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Status Section */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-medical-slate/30 bg-medical-dark/50 space-y-3">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <StatusDot status="active" />
            <span className="text-xs text-medical-light">AI Engine</span>
            <span className="ml-auto text-xs text-medical-success">Operational</span>
          </div>
          <div className="flex items-center gap-2">
            <StatusDot status="active" />
            <span className="text-xs text-medical-light">Processing</span>
            <span className="ml-auto text-xs text-medical-success">Ready</span>
          </div>
          <div className="flex items-center gap-2">
            <StatusDot status="active" />
            <span className="text-xs text-medical-light">GPU</span>
            <span className="ml-auto text-xs text-medical-success">Available</span>
          </div>
        </div>

        {/* User Profile */}
        <div className="pt-3 border-t border-medical-slate/30">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-accent flex items-center justify-center text-sm font-semibold text-white">
              AI
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-medical-light truncate">
                AI Analyst
              </p>
              <p className="text-xs text-medical-slate truncate">
                analyst@medvision.ai
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
