"use client"

import React, { useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Download,
} from "lucide-react"
import { Button } from "../ui/Button"
import clsx from "clsx"

interface MRIViewerProps {
  title: string
  sliceCount?: number
  currentSlice?: number
  onSliceChange?: (slice: number) => void
  onZoom?: (zoom: number) => void
  onFullscreen?: () => void
  renderSlice?: (slice: number) => React.ReactNode
  controls?: boolean
  fullscreen?: boolean
}

export function MRIViewer({
  title,
  sliceCount = 120,
  currentSlice = 60,
  onSliceChange,
  onZoom,
  onFullscreen,
  renderSlice,
  controls = true,
  fullscreen = false,
}: MRIViewerProps) {
  const [zoom, setZoom] = useState(100)
  const [slice, setSlice] = useState(currentSlice)

  const handleSliceChange = (newSlice: number) => {
    const bounded = Math.max(0, Math.min(newSlice, sliceCount - 1))
    setSlice(bounded)
    onSliceChange?.(bounded)
  }

  const handleZoom = (delta: number) => {
    const newZoom = Math.max(50, Math.min(200, zoom + delta))
    setZoom(newZoom)
    onZoom?.(newZoom)
  }

  // Generate gradient MRI visualization
  const generateMRIGradient = () => {
    const sliceOffset = (slice / sliceCount) * 100
    return `linear-gradient(135deg, 
      rgba(14, 165, 233, ${0.1 + sliceOffset / 200}) 0%, 
      rgba(15, 27, 60, ${0.3 + sliceOffset / 300}) 50%, 
      rgba(14, 165, 233, ${0.1 + sliceOffset / 200}) 100%)`
  }

  return (
    <div
      className={clsx(
        "rounded-lg bg-gradient-to-br from-medical-midnight to-medical-dark border border-medical-slate shadow-medical overflow-hidden",
        fullscreen && "fixed inset-0 z-50 rounded-none border-0"
      )}
    >
      {/* Header */}
      <div className="px-6 py-3 border-b border-medical-slate flex items-center justify-between bg-medical-dark/50">
        <h3 className="text-sm font-semibold text-medical-light">{title}</h3>
        <span className="text-xs text-medical-slate">
          Slice {slice + 1} / {sliceCount}
        </span>
      </div>

      {/* Viewer Area */}
      <div className={clsx(
        "flex items-center justify-center bg-medical-navy/50 overflow-hidden",
        fullscreen ? "h-[calc(100vh-140px)]" : "h-96"
      )}>
        <div
          className="relative transition-transform duration-200"
          style={{ transform: `scale(${zoom / 100})` }}
        >
          {/* MRI Visualization */}
          <div
            className="w-80 h-80 rounded-lg border border-medical-accent/20 shadow-lg"
            style={{ background: generateMRIGradient() }}
          >
            {renderSlice ? (
              renderSlice(slice)
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-center p-4">
                <div className="text-6xl font-bold text-medical-accent/20 mb-2">
                  {Math.floor(Math.random() * 256)}
                </div>
                <p className="text-xs text-medical-slate">
                  MRI Slice {slice + 1}
                </p>
                <p className="text-xs text-medical-slate mt-2">
                  {Math.round(zoom)}%
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Controls */}
      {controls && (
        <div className="px-6 py-4 border-t border-medical-slate bg-medical-dark/50 space-y-4">
          {/* Slice Navigation */}
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleSliceChange(slice - 1)}
              disabled={slice === 0}
            >
              <ChevronLeft size={16} />
            </Button>

            <div className="flex-1">
              <input
                type="range"
                min="0"
                max={sliceCount - 1}
                value={slice}
                onChange={(e) => handleSliceChange(parseInt(e.target.value))}
                className="w-full h-1 bg-medical-slate/30 rounded-full appearance-none cursor-pointer"
                style={{
                  backgroundImage: `linear-gradient(to right, #0EA5E9 0%, #0EA5E9 ${(slice / (sliceCount - 1)) * 100}%, rgba(58, 69, 87, 0.3) ${(slice / (sliceCount - 1)) * 100}%, rgba(58, 69, 87, 0.3) 100%)`,
                }}
              />
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleSliceChange(slice + 1)}
              disabled={slice === sliceCount - 1}
            >
              <ChevronRight size={16} />
            </Button>
          </div>

          {/* Zoom & Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleZoom(-10)}
                disabled={zoom <= 50}
              >
                <ZoomOut size={16} />
              </Button>
              <span className="text-xs text-medical-slate w-12 text-center">
                {zoom}%
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleZoom(10)}
                disabled={zoom >= 200}
              >
                <ZoomIn size={16} />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={onFullscreen}
                title="Fullscreen"
              >
                <Maximize2 size={16} />
              </Button>
              <Button variant="secondary" size="sm" title="Download">
                <Download size={16} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
