"use client"

import React, { useState } from "react"
import { Eye } from "lucide-react"
import { Button } from "../ui/Button"

interface ComparisonViewerProps {
  title?: string
  beforeTitle?: string
  afterTitle?: string
  mode?: "side-by-side" | "split" | "overlay"
  onModeChange?: (mode: "side-by-side" | "split" | "overlay") => void
}

export function ComparisonViewer({
  title = "MRI Comparison",
  beforeTitle = "Original",
  afterTitle = "Enhanced",
  mode = "side-by-side",
  onModeChange,
}: ComparisonViewerProps) {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [overlayOpacity, setOverlayOpacity] = useState(100)

  const modes = [
    { id: "side-by-side", label: "Side-by-Side" },
    { id: "split", label: "Split View" },
    { id: "overlay", label: "Overlay" },
  ] as const

  // Generate comparison gradients
  const generateMRIGradient = (variant: "original" | "enhanced") => {
    if (variant === "original") {
      return `linear-gradient(135deg, 
        rgba(58, 69, 87, 0.3) 0%, 
        rgba(15, 27, 60, 0.5) 50%, 
        rgba(58, 69, 87, 0.3) 100%)`
    } else {
      return `linear-gradient(135deg, 
        rgba(14, 165, 233, 0.3) 0%, 
        rgba(14, 165, 233, 0.2) 50%, 
        rgba(14, 165, 233, 0.3) 100%)`
    }
  }

  const MRITile = ({ variant }: { variant: "original" | "enhanced" }) => (
    <div
      className="w-full h-80 rounded-lg border border-medical-accent/20 flex items-center justify-center"
      style={{ background: generateMRIGradient(variant) }}
    >
      <div className="text-center">
        <div className="text-5xl font-bold text-medical-accent/20 mb-2">
          {Math.floor(Math.random() * 256)}
        </div>
        <p className="text-xs text-medical-slate">
          {variant === "original" ? "Base MRI" : "AI Enhanced"}
        </p>
      </div>
    </div>
  )

  return (
    <div className="rounded-lg bg-medical-dark border border-medical-slate shadow-medical overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-medical-slate flex items-center justify-between">
        <h3 className="text-lg font-semibold text-medical-light">{title}</h3>

        {/* Mode Selector */}
        <div className="flex gap-2">
          {modes.map((m) => (
            <Button
              key={m.id}
              variant={mode === m.id ? "primary" : "secondary"}
              size="sm"
              onClick={() => onModeChange?.(m.id)}
            >
              {m.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Viewer Area */}
      <div className="px-6 py-6 bg-medical-navy/30">
        {mode === "side-by-side" && (
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-medical-slate mb-3">{beforeTitle}</p>
              <MRITile variant="original" />
            </div>
            <div>
              <p className="text-xs text-medical-slate mb-3">{afterTitle}</p>
              <MRITile variant="enhanced" />
            </div>
          </div>
        )}

        {mode === "split" && (
          <div className="relative">
            <p className="text-xs text-medical-slate mb-3">Split View - Drag to compare</p>
            <div className="relative h-80 rounded-lg border border-medical-accent/20 overflow-hidden">
              {/* Before */}
              <div className="absolute inset-0 bg-medical-dark/50" style={{ background: generateMRIGradient("original") }} />

              {/* After */}
              <div
                className="absolute inset-0 bg-medical-dark/50 transition-none"
                style={{
                  background: generateMRIGradient("enhanced"),
                  clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
                }}
              />

              {/* Slider Handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-gradient-accent cursor-col-resize transition-none"
                style={{
                  left: `${sliderPosition}%`,
                  transform: "translateX(-50%)",
                }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-medical-accent rounded-lg flex items-center justify-center shadow-lg">
                  <Eye size={16} className="text-white" />
                </div>
              </div>

              {/* Overlay Input */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={(e) => setSliderPosition(parseFloat(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-col-resize z-10"
              />

              {/* Labels */}
              <div className="absolute top-4 left-4 text-xs text-medical-light font-medium">
                {beforeTitle}
              </div>
              <div className="absolute top-4 right-4 text-xs text-medical-light font-medium">
                {afterTitle}
              </div>
            </div>
          </div>
        )}

        {mode === "overlay" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs text-medical-slate">Overlay Opacity</p>
              <span className="text-xs text-medical-light">{overlayOpacity}%</span>
            </div>
            <div className="relative h-80 rounded-lg border border-medical-accent/20 overflow-hidden mb-4">
              {/* Base */}
              <div className="absolute inset-0" style={{ background: generateMRIGradient("original") }} />

              {/* Overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: generateMRIGradient("enhanced"),
                  opacity: overlayOpacity / 100,
                }}
              />
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={overlayOpacity}
              onChange={(e) => setOverlayOpacity(parseFloat(e.target.value))}
              className="w-full h-2 bg-medical-slate/30 rounded-full appearance-none cursor-pointer"
              style={{
                backgroundImage: `linear-gradient(to right, #0EA5E9 0%, #0EA5E9 ${overlayOpacity}%, rgba(58, 69, 87, 0.3) ${overlayOpacity}%, rgba(58, 69, 87, 0.3) 100%)`,
              }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
