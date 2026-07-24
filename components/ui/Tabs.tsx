"use client"

import React from "react"
import clsx from "clsx"

interface TabsProps {
  defaultValue: string
  children: React.ReactNode
  className?: string
}

interface TabsListProps {
  children: React.ReactNode
  className?: string
}

interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string
}

interface TabsContentProps {
  value: string
  children: React.ReactNode
  className?: string
}

const TabsContext = React.createContext<{
  activeTab: string
  setActiveTab: (value: string) => void
}>({ activeTab: "", setActiveTab: () => {} })

export function Tabs({ defaultValue, children, className }: TabsProps) {
  const [activeTab, setActiveTab] = React.useState(defaultValue)

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  )
}

export function TabsList({ children, className }: TabsListProps) {
  return (
    <div
      className={clsx(
        "flex border-b border-medical-slate",
        className
      )}
    >
      {children}
    </div>
  )
}

export function TabsTrigger({ value, children, className, ...props }: TabsTriggerProps) {
  const { activeTab, setActiveTab } = React.useContext(TabsContext)
  const isActive = activeTab === value

  return (
    <button
      onClick={() => setActiveTab(value)}
      className={clsx(
        "px-4 py-3 text-sm font-medium transition-colors duration-200 relative",
        isActive
          ? "text-medical-accent"
          : "text-medical-slate hover:text-medical-light",
        className
      )}
      {...props}
    >
      {children}
      {isActive && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-accent" />
      )}
    </button>
  )
}

export function TabsContent({ value, children, className }: TabsContentProps) {
  const { activeTab } = React.useContext(TabsContext)

  if (activeTab !== value) return null

  return <div className={clsx("mt-4", className)}>{children}</div>
}
