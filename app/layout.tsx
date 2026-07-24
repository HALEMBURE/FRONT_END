import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "MedVision AI - Intelligent Medical Imaging",
  description:
    "Advanced AI-powered platform for medical MRI enhancement, analysis, and region-of-interest segmentation",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect fill='%230F1B3C' width='100' height='100'/><circle cx='50' cy='50' r='35' fill='%230EA5E9'/><circle cx='50' cy='50' r='28' fill='%231A2847'/><path d='M40 50 Q50 40 60 50 Q50 60 40 50' fill='%230EA5E9' opacity='0.6'/></svg>",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head />
      <body>{children}</body>
    </html>
  )
}
