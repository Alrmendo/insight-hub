"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  FileText,
  Download,
  Eye,
  MoreHorizontal,
  Calendar,
  User,
  TrendingUp,
  File,
  Presentation,
  Globe,
} from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import { useRouter } from "next/navigation"
import type { Document } from "@/types/documents"

interface DocumentCardProps {
  document: Document
}

const fileTypeIcons = {
  pdf: FileText,
  docx: File,
  pptx: Presentation,
  html: Globe,
}

const fileTypeColors = {
  pdf: "text-red-500",
  docx: "text-blue-500",
  pptx: "text-orange-500",
  html: "text-green-500",
}

export function DocumentCard({ document }: DocumentCardProps) {
  const { canAccess } = useAuth()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const IconComponent = fileTypeIcons[document.fileType as keyof typeof fileTypeIcons] || FileText
  const iconColor = fileTypeColors[document.fileType as keyof typeof fileTypeColors] || "text-gray-500"

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i]
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
  }

  const handleDownload = async () => {
    setIsLoading(true)
    // Simulate download
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsLoading(false)
  }

  const handleCardClick = () => {
    router.push(`/documents/${document.id}`)
  }

  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={handleCardClick}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <IconComponent className={`h-8 w-8 ${iconColor}`} />
            <div className="flex-1 min-w-0">
              <CardTitle className="text-base line-clamp-2">{document.title}</CardTitle>
              <CardDescription className="text-sm">{document.fileName}</CardDescription>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={(e) => {
                  e.stopPropagation()
                  handleCardClick()
                }}
              >
                <Eye className="mr-2 h-4 w-4" />
                Xem chi tiết
              </DropdownMenuItem>
              {canAccess("documents", "download") && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDownload()
                  }}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Tải xuống
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              {canAccess("documents", "update") && <DropdownMenuItem>Chỉnh sửa</DropdownMenuItem>}
              {canAccess("documents", "share") && <DropdownMenuItem>Chia sẻ</DropdownMenuItem>}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600 line-clamp-2">{document.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {document.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
          {document.tags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{document.tags.length - 3}
            </Badge>
          )}
        </div>

        {/* Metadata */}
        <div className="space-y-2 text-xs text-gray-500">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <User className="h-3 w-3" />
              <span>{document.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{formatDate(document.createdAt)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span>{formatFileSize(document.fileSize)}</span>
            <div className="flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              <span>{document.downloadCount} lượt tải</span>
            </div>
          </div>
        </div>

        {/* Category Badge */}
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-xs">
            {document.category}
          </Badge>
          <span className="text-xs text-gray-500">v{document.version}</span>
        </div>
      </CardContent>
    </Card>
  )
}
