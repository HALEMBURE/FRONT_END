"use client"

import React, { useState } from "react"
import { AppLayout } from "@/components/layout/AppLayout"
import { Card, CardContent } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { Input, Select } from "@/components/ui/Input"
import {
  Upload,
  Search,
  Filter,
  Plus,
  ExternalLink,
  Download,
  Trash2,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react"
import clsx from "clsx"

// Mock MRI studies data
const mockStudiesData = [
  {
    id: "STU-2024-001",
    studyName: "Brain Glioma Analysis",
    mriType: "Brain MRI",
    modality: "T1c",
    sampleType: "Pathological",
    slices: 148,
    resolution: "512x512",
    format: ".nii.gz",
    uploadDate: "2024-07-20",
    status: "Enhancement Complete",
    fileSize: "245 MB",
  },
  {
    id: "STU-2024-002",
    studyName: "Spine Degeneration Study",
    mriType: "Spine MRI",
    modality: "T2",
    sampleType: "Pathological",
    slices: 96,
    resolution: "256x256",
    format: ".nii",
    uploadDate: "2024-07-19",
    status: "Processing",
    fileSize: "156 MB",
  },
  {
    id: "STU-2024-003",
    studyName: "Normal Brain Baseline",
    mriType: "Brain MRI",
    modality: "FLAIR",
    sampleType: "Normal",
    slices: 160,
    resolution: "512x512",
    format: ".nii.gz",
    uploadDate: "2024-07-18",
    status: "Segmentation Complete",
    fileSize: "312 MB",
  },
  {
    id: "STU-2024-004",
    studyName: "Lesion Detection Protocol",
    mriType: "Brain MRI",
    modality: "T1",
    sampleType: "Pathological",
    slices: 140,
    resolution: "512x512",
    format: ".nii.gz",
    uploadDate: "2024-07-17",
    status: "Ready",
    fileSize: "278 MB",
  },
  {
    id: "STU-2024-005",
    studyName: "Vertebral Compression",
    mriType: "Spine MRI",
    modality: "STIR",
    sampleType: "Pathological",
    slices: 88,
    resolution: "256x256",
    format: ".nii",
    uploadDate: "2024-07-16",
    status: "Ready",
    fileSize: "142 MB",
  },
]

export default function StudiesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [mriTypeFilter, setMriTypeFilter] = useState("all")
  const [modalityFilter, setModalityFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  const getStatusIcon = (status: string) => {
    if (status === "Ready") return <Clock size={14} className="text-medical-info" />
    if (status === "Processing") return <Clock size={14} className="text-medical-warning animate-pulse" />
    if (status.includes("Complete")) return <CheckCircle size={14} className="text-medical-success" />
    return <AlertCircle size={14} className="text-medical-error" />
  }

  const getStatusBadgeVariant = (status: string) => {
    if (status === "Ready") return "info"
    if (status === "Processing") return "warning"
    if (status.includes("Complete")) return "success"
    return "error"
  }

  const filteredStudies = mockStudiesData.filter((study) => {
    const matchesSearch =
      study.studyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      study.id.includes(searchQuery)
    const matchesMriType = mriTypeFilter === "all" || study.mriType === mriTypeFilter
    const matchesModality = modalityFilter === "all" || study.modality === modalityFilter
    const matchesStatus = statusFilter === "all" || study.status === statusFilter

    return matchesSearch && matchesMriType && matchesModality && matchesStatus
  })

  return (
    <AppLayout
      topNavProps={{
        title: "MRI Studies",
        breadcrumb: [
          { label: "Dashboard", href: "/" },
          { label: "MRI Studies" },
        ],
      }}
    >
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-medical-light mb-2">
              MRI Studies Management
            </h1>
            <p className="text-medical-slate">
              Browse, manage, and analyze your MRI imaging studies
            </p>
          </div>

          <Button>
            <Upload size={16} className="mr-2" />
            Upload New Study
          </Button>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <Input
                placeholder="Search studies or IDs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                icon={<Search size={16} />}
              />

              <Select
                label="MRI Type"
                value={mriTypeFilter}
                onChange={(e) => setMriTypeFilter(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="Brain MRI">Brain MRI</option>
                <option value="Spine MRI">Spine MRI</option>
              </Select>

              <Select
                label="Modality"
                value={modalityFilter}
                onChange={(e) => setModalityFilter(e.target.value)}
              >
                <option value="all">All Modalities</option>
                <option value="T1">T1</option>
                <option value="T1c">T1c</option>
                <option value="T2">T2</option>
                <option value="FLAIR">FLAIR</option>
                <option value="STIR">STIR</option>
              </Select>

              <Select
                label="Status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="Ready">Ready</option>
                <option value="Processing">Processing</option>
                <option value="Enhancement Complete">Enhancement Complete</option>
                <option value="Segmentation Complete">Segmentation Complete</option>
              </Select>

              <Button
                variant="secondary"
                className="mt-6"
              >
                <Filter size={16} className="mr-2" />
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Studies Table */}
        <Card>
          <div className="px-6 py-4 border-b border-medical-slate flex items-center justify-between">
            <h3 className="text-lg font-semibold text-medical-light">
              Studies ({filteredStudies.length})
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-medical-slate">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-medical-slate uppercase">
                    Study ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-medical-slate uppercase">
                    Study Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-medical-slate uppercase">
                    MRI Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-medical-slate uppercase">
                    Modality
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-medical-slate uppercase">
                    Slices
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-medical-slate uppercase">
                    Resolution
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-medical-slate uppercase">
                    File Size
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-medical-slate uppercase">
                    Status
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-medical-slate uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredStudies.map((study, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-medical-slate/30 hover:bg-medical-dark/30 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-mono text-medical-accent">
                      {study.id}
                    </td>
                    <td className="px-6 py-4 text-sm text-medical-light">
                      {study.studyName}
                    </td>
                    <td className="px-6 py-4 text-sm text-medical-light">
                      {study.mriType}
                    </td>
                    <td className="px-6 py-4 text-sm text-medical-light">
                      {study.modality}
                    </td>
                    <td className="px-6 py-4 text-sm text-medical-light">
                      {study.slices}
                    </td>
                    <td className="px-6 py-4 text-sm text-medical-light">
                      {study.resolution}
                    </td>
                    <td className="px-6 py-4 text-sm text-medical-slate">
                      {study.fileSize}
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={getStatusBadgeVariant(study.status) as any}
                        icon={getStatusIcon(study.status)}
                      >
                        {study.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        title="View Details"
                      >
                        <ExternalLink size={16} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        title="Download"
                      >
                        <Download size={16} />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {filteredStudies.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="text-medical-slate mb-2">No studies found</div>
              <p className="text-sm text-medical-slate/60">
                Try adjusting your search or filter criteria
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}
