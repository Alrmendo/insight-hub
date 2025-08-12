"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/hooks/use-toast"
import { Upload, X, FileText, File, Presentation, Globe, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface UploadDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

interface UploadFile {
  file: File
  id: string
  progress: number
  status: "pending" | "uploading" | "processing" | "completed" | "error"
  suggestedTags?: string[]
  suggestedCategory?: string
}

const fileTypeIcons = {
  pdf: FileText,
  docx: File,
  pptx: Presentation,
  html: Globe,
}

const categories = ["Bảng giá", "Hướng dẫn", "Marketing", "Chính sách", "Báo cáo", "Khuyến mãi", "Sản phẩm"]

export function UploadDialog({ open, onOpenChange }: UploadDialogProps) {
  const [files, setFiles] = useState<UploadFile[]>([])
  const [dragActive, setDragActive] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const { toast } = useToast()

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const droppedFiles = Array.from(e.dataTransfer.files)
    handleFiles(droppedFiles)
  }, [])

  const handleFiles = (fileList: File[]) => {
    const validFiles = fileList.filter((file) => {
      const validTypes = [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        "text/html",
      ]
      const maxSize = 200 * 1024 * 1024 // 200MB

      if (!validTypes.includes(file.type)) {
        toast({
          title: "Loại file không hỗ trợ",
          description: `File ${file.name} không được hỗ trợ. Chỉ chấp nhận PDF, DOCX, PPTX, HTML.`,
          variant: "destructive",
        })
        return false
      }

      if (file.size > maxSize) {
        toast({
          title: "File quá lớn",
          description: `File ${file.name} vượt quá giới hạn 200MB.`,
          variant: "destructive",
        })
        return false
      }

      return true
    })

    const newFiles: UploadFile[] = validFiles.map((file) => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      progress: 0,
      status: "pending",
    }))

    setFiles((prev) => [...prev, ...newFiles])

    // Simulate AI processing for tags and categories
    newFiles.forEach((uploadFile) => {
      setTimeout(
        () => {
          const suggestedTags = generateSuggestedTags(uploadFile.file.name)
          const suggestedCategory = generateSuggestedCategory(uploadFile.file.name)

          setFiles((prev) =>
            prev.map((f) =>
              f.id === uploadFile.id ? { ...f, suggestedTags, suggestedCategory, status: "completed" } : f,
            ),
          )
        },
        1000 + Math.random() * 2000,
      )
    })
  }

  const generateSuggestedTags = (fileName: string): string[] => {
    const name = fileName.toLowerCase()
    const tags: string[] = []

    if (name.includes("gia") || name.includes("price")) tags.push("giá cả")
    if (name.includes("san-pham") || name.includes("product")) tags.push("sản phẩm")
    if (name.includes("huong-dan") || name.includes("guide")) tags.push("hướng dẫn")
    if (name.includes("khuyen-mai") || name.includes("promotion")) tags.push("khuyến mãi")
    if (name.includes("q4") || name.includes("quy-4")) tags.push("Q4")
    if (name.includes("2024")) tags.push("2024")

    return tags.length > 0 ? tags : ["tài liệu", "bán hàng"]
  }

  const generateSuggestedCategory = (fileName: string): string => {
    const name = fileName.toLowerCase()

    if (name.includes("gia") || name.includes("price")) return "Bảng giá"
    if (name.includes("huong-dan") || name.includes("guide")) return "Hướng dẫn"
    if (name.includes("khuyen-mai") || name.includes("promotion")) return "Khuyến mãi"
    if (name.includes("chinh-sach") || name.includes("policy")) return "Chính sách"

    return "Sản phẩm"
  }

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }

  const handleUpload = async () => {
    if (files.length === 0) return

    setIsProcessing(true)

    // Simulate upload process
    for (const file of files) {
      setFiles((prev) => prev.map((f) => (f.id === file.id ? { ...f, status: "uploading" } : f)))

      // Simulate progress
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise((resolve) => setTimeout(resolve, 100))
        setFiles((prev) => prev.map((f) => (f.id === file.id ? { ...f, progress } : f)))
      }

      setFiles((prev) => prev.map((f) => (f.id === file.id ? { ...f, status: "completed" } : f)))
    }

    setIsProcessing(false)
    toast({
      title: "Tải lên thành công",
      description: `Đã tải lên ${files.length} tài liệu.`,
    })

    setTimeout(() => {
      onOpenChange(false)
      setFiles([])
    }, 1000)
  }

  const getFileIcon = (file: File) => {
    const extension = file.name.split(".").pop()?.toLowerCase()
    const IconComponent = fileTypeIcons[extension as keyof typeof fileTypeIcons] || File
    return IconComponent
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Tải lên tài liệu</DialogTitle>
          <DialogDescription>
            Kéo thả hoặc chọn file để tải lên. Hỗ trợ PDF, DOCX, PPTX, HTML (tối đa 200MB).
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Drop Zone */}
          <div
            className={cn(
              "border-2 border-dashed rounded-lg p-8 text-center transition-colors",
              dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-gray-400",
            )}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <div className="space-y-2">
              <p className="text-lg font-medium">Kéo thả file vào đây</p>
              <p className="text-gray-500">hoặc</p>
              <Button variant="outline" onClick={() => document.getElementById("file-input")?.click()}>
                Chọn file từ máy tính
              </Button>
              <input
                id="file-input"
                type="file"
                multiple
                accept=".pdf,.docx,.pptx,.html"
                className="hidden"
                onChange={(e) => e.target.files && handleFiles(Array.from(e.target.files))}
              />
            </div>
          </div>

          {/* File List */}
          {files.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-medium">File đã chọn ({files.length})</h3>
              <div className="space-y-3">
                {files.map((uploadFile) => {
                  const IconComponent = getFileIcon(uploadFile.file)
                  return (
                    <div key={uploadFile.id} className="border rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <IconComponent className="h-8 w-8 text-blue-500 mt-1" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium truncate">{uploadFile.file.name}</h4>
                            <Button variant="ghost" size="sm" onClick={() => removeFile(uploadFile.id)}>
                              <X className="h-4 w-4" />
                            </Button>
                          </div>

                          <p className="text-sm text-gray-500 mb-2">
                            {(uploadFile.file.size / (1024 * 1024)).toFixed(1)} MB
                          </p>

                          {uploadFile.status === "uploading" && (
                            <Progress value={uploadFile.progress} className="mb-2" />
                          )}

                          {uploadFile.suggestedTags && (
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <Sparkles className="h-4 w-4 text-yellow-500" />
                                <span className="text-sm font-medium">Thẻ gợi ý:</span>
                              </div>
                              <div className="flex flex-wrap gap-1">
                                {uploadFile.suggestedTags.map((tag) => (
                                  <Badge key={tag} variant="secondary" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>

                              {uploadFile.suggestedCategory && (
                                <div className="flex items-center gap-2 mt-2">
                                  <span className="text-sm font-medium">Danh mục gợi ý:</span>
                                  <Badge variant="outline">{uploadFile.suggestedCategory}</Badge>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Upload Button */}
          {files.length > 0 && (
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setFiles([])}>
                Xóa tất cả
              </Button>
              <Button onClick={handleUpload} disabled={isProcessing}>
                {isProcessing ? "Đang tải lên..." : `Tải lên ${files.length} file`}
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
