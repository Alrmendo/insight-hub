"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DocumentPreview } from "./document-preview"
import { DocumentVersions } from "./document-versions"
import { DocumentComments } from "./document-comments"
import { DocumentShare } from "./document-share"
import { RelatedDocuments } from "./related-documents"
import { DocumentEditor } from "./document-editor"
import {
  Download,
  Edit,
  Share,
  Star,
  Eye,
  Calendar,
  User,
  TrendingUp,
  FileText,
  ArrowLeft,
  MoreHorizontal,
  Pin,
  Archive,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useRouter } from "next/navigation"
import type { Document } from "@/types/documents"

interface DocumentDetailProps {
  documentId: string
}

// Mock document data - in real app this would come from API
const mockDocument: Document = {
  id: "1",
  title: "Bảng giá sản phẩm Q4 2024",
  description:
    "Bảng giá chi tiết cho tất cả sản phẩm trong quý 4 với các chương trình khuyến mãi đặc biệt. Tài liệu này bao gồm giá niêm yết, giá khuyến mãi, và các điều kiện áp dụng cho từng sản phẩm.",
  fileName: "bang-gia-q4-2024.pdf",
  fileSize: 2.5 * 1024 * 1024,
  fileType: "pdf",
  tags: ["giá cả", "sản phẩm", "Q4", "khuyến mãi"],
  category: "Bảng giá",
  author: "Nguyễn Văn A",
  createdAt: "2024-12-15T10:30:00Z",
  updatedAt: "2024-12-15T10:30:00Z",
  downloadCount: 45,
  version: "1.0",
  status: "published",
  department: "Sales",
}

export function DocumentDetail({ documentId }: DocumentDetailProps) {
  const { user, canAccess } = useAuth()
  const router = useRouter()
  const [document, setDocument] = useState<Document | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isPinned, setIsPinned] = useState(false)
  const [isStarred, setIsStarred] = useState(false)
  const [showEditor, setShowEditor] = useState(false)
  const [activeTab, setActiveTab] = useState("preview")

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setDocument(mockDocument)
      setIsLoading(false)
    }, 500)
  }, [documentId])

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
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const handleDownload = async () => {
    // Simulate download
    console.log("Downloading document:", document?.fileName)
  }

  const handlePin = () => {
    setIsPinned(!isPinned)
  }

  const handleStar = () => {
    setIsStarred(!isStarred)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <FileText className="h-8 w-8 text-gray-400 mx-auto mb-4 animate-pulse" />
          <p className="text-gray-500">Đang tải tài liệu...</p>
        </div>
      </div>
    )
  }

  if (!document) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Không tìm thấy tài liệu</h3>
          <p className="text-gray-500 mb-4">Tài liệu có thể đã bị xóa hoặc bạn không có quyền truy cập</p>
          <Button onClick={() => router.back()}>Quay lại</Button>
        </div>
      </div>
    )
  }

  if (showEditor && canAccess("documents", "update")) {
    return <DocumentEditor document={document} onClose={() => setShowEditor(false)} />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Quay lại
        </Button>
        <div className="h-6 w-px bg-gray-300" />
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-blue-500" />
          <span className="text-sm text-gray-500">Tài liệu</span>
        </div>
      </div>

      {/* Document Header */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <CardTitle className="text-2xl">{document.title}</CardTitle>
                {isPinned && <Pin className="h-5 w-5 text-orange-500" />}
                {isStarred && <Star className="h-5 w-5 text-yellow-500 fill-current" />}
              </div>
              <CardDescription className="text-base">{document.description}</CardDescription>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {document.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleStar}>
                <Star className={`h-4 w-4 ${isStarred ? "fill-current text-yellow-500" : ""}`} />
              </Button>
              <Button variant="outline" size="sm" onClick={handlePin}>
                <Pin className={`h-4 w-4 ${isPinned ? "text-orange-500" : ""}`} />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {canAccess("documents", "update") && (
                    <DropdownMenuItem onClick={() => setShowEditor(true)}>
                      <Edit className="mr-2 h-4 w-4" />
                      Chỉnh sửa
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={() => setActiveTab("share")}>
                    <Share className="mr-2 h-4 w-4" />
                    Chia sẻ
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Archive className="mr-2 h-4 w-4" />
                    Lưu trữ
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Metadata */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-gray-400" />
              <div>
                <p className="text-sm font-medium">{document.author}</p>
                <p className="text-xs text-gray-500">Tác giả</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <div>
                <p className="text-sm font-medium">{formatDate(document.createdAt)}</p>
                <p className="text-xs text-gray-500">Ngày tạo</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-gray-400" />
              <div>
                <p className="text-sm font-medium">{document.downloadCount}</p>
                <p className="text-xs text-gray-500">Lượt tải</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-gray-400" />
              <div>
                <p className="text-sm font-medium">{formatFileSize(document.fileSize)}</p>
                <p className="text-xs text-gray-500">Kích thước</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-4 border-t">
            <Button onClick={() => setActiveTab("preview")}>
              <Eye className="mr-2 h-4 w-4" />
              Xem trước
            </Button>
            {canAccess("documents", "download") && (
              <Button variant="outline" onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" />
                Tải xuống
              </Button>
            )}
            {canAccess("documents", "update") && (
              <Button variant="outline" onClick={() => setShowEditor(true)}>
                <Edit className="mr-2 h-4 w-4" />
                Chỉnh sửa
              </Button>
            )}
            <Button variant="outline" onClick={() => setActiveTab("share")}>
              <Share className="mr-2 h-4 w-4" />
              Chia sẻ
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="preview">Xem trước</TabsTrigger>
          <TabsTrigger value="comments">Bình luận</TabsTrigger>
          <TabsTrigger value="versions">Phiên bản</TabsTrigger>
          <TabsTrigger value="share">Chia sẻ</TabsTrigger>
          <TabsTrigger value="related">Liên quan</TabsTrigger>
        </TabsList>

        <TabsContent value="preview" className="space-y-4">
          <DocumentPreview document={document} />
        </TabsContent>

        <TabsContent value="comments" className="space-y-4">
          <DocumentComments documentId={document.id} />
        </TabsContent>

        <TabsContent value="versions" className="space-y-4">
          <DocumentVersions documentId={document.id} currentVersion={document.version} />
        </TabsContent>

        <TabsContent value="share" className="space-y-4">
          <DocumentShare document={document} />
        </TabsContent>

        <TabsContent value="related" className="space-y-4">
          <RelatedDocuments document={document} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
