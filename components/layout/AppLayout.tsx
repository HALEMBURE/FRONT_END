"use client"

import React from "react"
import { Sidebar } from "./Sidebar"
import { TopNav, TopNav as TopNavComponent } from "./TopNav"

interface AppLayoutProps {
  children: React.ReactNode
  topNavProps?: React.ComponentProps<typeof TopNavComponent>
}

export function AppLayout({ children, topNavProps }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-medical-navy">
      <Sidebar />
      <TopNav {...topNavProps} />
      <main className="ml-64 mt-16 p-8">
        {children}
      </main>
    </div>
  )
}
