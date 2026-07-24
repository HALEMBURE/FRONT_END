// Mock data service for MRI studies
// This file demonstrates the service architecture for future backend integration

export interface MRIStudy {
  id: string
  patientId: string
  mriType: "Brain MRI" | "Spine MRI"
  modality: "T1" | "T1c" | "T2" | "FLAIR" | "STIR"
  status: "Ready" | "Processing" | "Enhancement Complete" | "Segmentation Complete" | "Review Required"
  lastUpdated: string
  slices: number
  resolution: string
}

export interface PreprocessingResult {
  studyId: string
  duration: number
  operations: string[]
  metrics: {
    contrastImprovement: number
    sharpnessImprovement: number
    noiseReduction: number
  }
}

export interface EnhancementResult {
  studyId: string
  modelUsed: string
  metrics: {
    psnr: number
    ssim: number
    mse: number
  }
  duration: number
}

export interface SegmentationResult {
  studyId: string
  modelUsed: string
  roiClasses: string[]
  metrics: {
    diceScore: number
    jaccardIndex: number
    accuracy: number
  }
}

// Mock implementation - replace with actual API calls when backend is ready
export async function getMRIStudies(): Promise<MRIStudy[]> {
  // TODO: Replace with actual API call
  // return fetch('/api/studies').then(r => r.json())
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: "STU-2024-001",
          patientId: "PAT-5847",
          mriType: "Brain MRI",
          modality: "T1c",
          status: "Enhancement Complete",
          lastUpdated: "2 hours ago",
          slices: 148,
          resolution: "512x512",
        },
        {
          id: "STU-2024-002",
          patientId: "PAT-5848",
          mriType: "Spine MRI",
          modality: "T2",
          status: "Processing",
          lastUpdated: "15 minutes ago",
          slices: 96,
          resolution: "256x256",
        },
      ])
    }, 300)
  })
}

export async function uploadMRI(file: File): Promise<{ studyId: string; status: string }> {
  // TODO: Replace with actual file upload API
  // return fetch('/api/upload', { method: 'POST', body: formData })
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        studyId: `STU-${Date.now()}`,
        status: "uploaded",
      })
    }, 500)
  })
}

export async function preprocessMRI(studyId: string): Promise<PreprocessingResult> {
  // TODO: Replace with actual backend call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        studyId,
        duration: 2.1,
        operations: ["normalize", "denoise", "contrast_enhancement"],
        metrics: {
          contrastImprovement: 12,
          sharpnessImprovement: 8,
          noiseReduction: 24,
        },
      })
    }, 2100)
  })
}

export async function enhanceMRI(studyId: string, model: string): Promise<EnhancementResult> {
  // TODO: Replace with actual backend call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        studyId,
        modelUsed: model,
        metrics: {
          psnr: 34.2,
          ssim: 0.89,
          mse: 12.4,
        },
        duration: 2.4,
      })
    }, 2400)
  })
}

export async function segmentROI(
  studyId: string,
  model: string,
  roiClasses: string[]
): Promise<SegmentationResult> {
  // TODO: Replace with actual backend call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        studyId,
        modelUsed: model,
        roiClasses,
        metrics: {
          diceScore: 0.92,
          jaccardIndex: 0.87,
          accuracy: 0.96,
        },
      })
    }, 1800)
  })
}

export async function generateReport(studyId: string): Promise<{ reportId: string; url: string }> {
  // TODO: Replace with actual report generation API
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        reportId: `RPT-${studyId}`,
        url: `/reports/${studyId}`,
      })
    }, 1000)
  })
}
