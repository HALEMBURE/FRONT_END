"use client"

import React from "react"
import { AppLayout } from "@/components/layout/AppLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs"
import {
  FileText,
  Download,
  Share2,
  Printer,
  BarChart3,
  Brain,
  CheckCircle,
} from "lucide-react"

const reportSections = [
  { title: "Executive Summary", status: "complete" },
  { title: "Study Information", status: "complete" },
  { title: "Dataset Analysis", status: "complete" },
  { title: "MRI Quality Assessment", status: "complete" },
  { title: "Preprocessing Results", status: "complete" },
  { title: "AI Enhancement", status: "complete" },
  { title: "ROI Segmentation", status: "complete" },
  { title: "Evaluation Metrics", status: "complete" },
  { title: "Model Performance", status: "complete" },
  { title: "System Performance", status: "complete" },
  { title: "Conclusion", status: "complete" },
]

export default function ReportsPage() {
  return (
    <AppLayout
      topNavProps={{
        title: "Reports",
        breadcrumb: [
          { label: "Dashboard", href: "/" },
          { label: "Reports" },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-medical-light mb-2">
              Report Center
            </h1>
            <p className="text-medical-slate">
              Generate and manage comprehensive analysis reports
            </p>
          </div>

          <div className="flex gap-2">
            <Button variant="secondary">
              <Share2 size={16} className="mr-2" />
              Share
            </Button>
            <Button variant="secondary">
              <Printer size={16} className="mr-2" />
              Print
            </Button>
            <Button>
              <Download size={16} className="mr-2" />
              Export PDF
            </Button>
          </div>
        </div>

        {/* Report Preview */}
        <Card className="p-8">
          <div className="space-y-6">
            {/* Header */}
            <div className="text-center border-b border-medical-slate/30 pb-6">
              <h1 className="text-3xl font-bold text-medical-light mb-2">
                MRI Analysis Report
              </h1>
              <p className="text-medical-slate">
                Comprehensive Analysis and Evaluation Report
              </p>
              <div className="flex justify-center gap-4 mt-4 text-sm text-medical-slate">
                <span>Study ID: STU-2024-001</span>
                <span>Date: 2024-07-25</span>
                <span>Patient ID: PAT-5847</span>
              </div>
            </div>

            {/* Sections */}
            <div className="space-y-4">
              {reportSections.map((section, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-medical-dark/50"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-medical-slate">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm text-medical-light font-medium">
                      {section.title}
                    </span>
                  </div>
                  <Badge variant="success" icon={<CheckCircle size={12} />}>
                    Complete
                  </Badge>
                </div>
              ))}
            </div>

            {/* Sample Content */}
            <div className="mt-6 pt-6 border-t border-medical-slate/30 space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-medical-light mb-2">
                  Executive Summary
                </h3>
                <p className="text-sm text-medical-slate leading-relaxed">
                  This comprehensive report presents the results of advanced AI-powered analysis performed on MRI imaging data. The study involved preprocessing, enhancement, and segmentation workflows applied to volumetric MRI datasets. All processing steps were completed successfully with high-quality outputs.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-medical-light mb-2">
                  Key Findings
                </h3>
                <ul className="text-sm text-medical-slate space-y-1 list-disc list-inside">
                  <li>Enhanced image quality with PSNR improvement of 34.2</li>
                  <li>Successful ROI segmentation with Dice score of 0.92</li>
                  <li>GPU processing throughput: 48 volumes per hour</li>
                  <li>System performance within optimal parameters</li>
                </ul>
              </div>
            </div>
          </div>
        </Card>

        {/* Report History */}
        <Card>
          <CardHeader>
            <CardTitle>Generated Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {[
                { id: 1, date: "2024-07-25", study: "STU-2024-001", status: "Ready" },
                { id: 2, date: "2024-07-24", study: "STU-2024-002", status: "Ready" },
                { id: 3, date: "2024-07-23", study: "STU-2024-003", status: "Ready" },
              ].map((report, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 border border-medical-slate/30 rounded-lg hover:bg-medical-dark/30"
                >
                  <div className="flex items-center gap-3">
                    <FileText size={20} className="text-medical-accent" />
                    <div>
                      <p className="text-sm font-medium text-medical-light">
                        {report.study}
                      </p>
                      <p className="text-xs text-medical-slate">{report.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="success">{report.status}</Badge>
                    <Button variant="ghost" size="sm">
                      <Download size={16} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
