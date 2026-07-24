"use client"

import React, { useState } from "react"
import { AppLayout } from "@/components/layout/AppLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Input, Select } from "@/components/ui/Input"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs"
import { Moon, Sun } from "lucide-react"

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(true)
  const [notifications, setNotifications] = useState(true)

  return (
    <AppLayout
      topNavProps={{
        title: "Settings",
        breadcrumb: [
          { label: "Dashboard", href: "/" },
          { label: "Settings" },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-medical-light mb-2">
            Settings
          </h1>
          <p className="text-medical-slate">
            Configure application preferences and system settings
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="preferences">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="preferences">Preferences</TabsTrigger>
            <TabsTrigger value="display">Display</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>

          {/* Preferences */}
          <TabsContent value="preferences" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Default Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-medical-light mb-2">
                    Default MRI Type
                  </label>
                  <Select>
                    <option>Brain MRI</option>
                    <option>Spine MRI</option>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-medical-light mb-2">
                    Default Modality
                  </label>
                  <Select>
                    <option>T1</option>
                    <option>T1c</option>
                    <option>T2</option>
                    <option>FLAIR</option>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-medical-light mb-2">
                    Default AI Model
                  </label>
                  <Select>
                    <option>U-Net Enhancement</option>
                    <option>Autoencoder</option>
                    <option>Transformer Enhancement</option>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-medical-light mb-2">
                    Auto-Save Interval (seconds)
                  </label>
                  <Input type="number" defaultValue="60" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Viewer Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-medical-light">
                    Show Annotations by Default
                  </label>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-medical-light">
                    Enable Slice Prediction
                  </label>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-medical-light mb-2">
                    Default Comparison Mode
                  </label>
                  <Select>
                    <option>Side-by-Side</option>
                    <option>Split View</option>
                    <option>Overlay</option>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Display */}
          <TabsContent value="display" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Theme Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-medical-light">
                    Dark Mode
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setDarkMode(true)}
                      className={`p-2 rounded ${
                        darkMode ? "bg-medical-accent" : "bg-medical-dark"
                      }`}
                    >
                      <Moon size={16} />
                    </button>
                    <button
                      onClick={() => setDarkMode(false)}
                      className={`p-2 rounded ${
                        !darkMode ? "bg-medical-accent" : "bg-medical-dark"
                      }`}
                    >
                      <Sun size={16} />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-medical-light mb-2">
                    UI Scale
                  </label>
                  <input type="range" min="80" max="120" defaultValue="100" className="w-full" />
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-medical-light">
                    Reduce Motion
                  </label>
                  <input type="checkbox" className="w-4 h-4" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications */}
          <TabsContent value="notifications" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-medical-light">
                    Enable Notifications
                  </label>
                  <input
                    type="checkbox"
                    checked={notifications}
                    onChange={(e) => setNotifications(e.target.checked)}
                    className="w-4 h-4"
                  />
                </div>

                {notifications && (
                  <>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-medical-light">
                        Processing Complete
                      </label>
                      <input type="checkbox" defaultChecked className="w-4 h-4" />
                    </div>

                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-medical-light">
                        Errors & Warnings
                      </label>
                      <input type="checkbox" defaultChecked className="w-4 h-4" />
                    </div>

                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-medical-light">
                        System Updates
                      </label>
                      <input type="checkbox" className="w-4 h-4" />
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* System */}
          <TabsContent value="system" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>System Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-medical-slate">Application Version</span>
                  <span className="text-medical-light font-medium">1.0.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-medical-slate">Build</span>
                  <span className="text-medical-light font-medium">20240725</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-medical-slate">Framework</span>
                  <span className="text-medical-light font-medium">Next.js 14</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-medical-slate">Last Updated</span>
                  <span className="text-medical-light font-medium">2024-07-25</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Storage & Cache</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-medical-light">
                    Cache Size: 2.3 GB
                  </label>
                  <Button variant="secondary" size="sm">
                    Clear Cache
                  </Button>
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-medical-light">
                    Temporary Files: 456 MB
                  </label>
                  <Button variant="secondary" size="sm">
                    Clean Up
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Advanced</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="secondary" className="w-full">
                  Reset Settings
                </Button>
                <Button variant="danger" className="w-full">
                  Export Data
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}
