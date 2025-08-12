export interface Document {
  id: string
  title: string
  description: string
  fileName: string
  fileSize: number
  fileType: string
  tags: string[]
  category: string
  author: string
  createdAt: string
  updatedAt: string
  downloadCount: number
  version: string
  status: "draft" | "published" | "archived"
  department: string
  url?: string
  thumbnailUrl?: string
}

export interface DocumentFilter {
  category?: string
  tags?: string[]
  author?: string
  dateRange?: {
    from: Date
    to: Date
  }
  fileType?: string
  department?: string
}

export interface DocumentUpload {
  file: File
  title: string
  description: string
  tags: string[]
  category: string
  department: string
}
