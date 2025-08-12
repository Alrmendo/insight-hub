"use client"

import { useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, Search, Filter, Grid, List, Plus, FileText } from "lucide-react"
import { UploadDialog } from "./upload-dialog"
import { DocumentCard } from "./document-card"
import { DocumentList } from "./document-list"
import type { Document } from "@/types/documents"

// Mock data for demonstration
const mockDocuments: Document[] = [
  {
    id: "1",
    title: "Bảng giá sản phẩm Q4 2024",
    description: "Bảng giá chi tiết cho tất cả sản phẩm trong quý 4",
    fileName: "bang-gia-q4-2024.pdf",
    fileSize: 2.5 * 1024 * 1024, // 2.5MB
    fileType: "pdf",
    tags: ["giá cả", "sản phẩm", "Q4"],
    category: "Bảng giá",
    author: "Nguyễn Văn A",
    createdAt: "2024-12-15T10:30:00Z",
    updatedAt: "2024-12-15T10:30:00Z",
    downloadCount: 45,
    version: "1.0",
    status: "published",
    department: "Sales",
  },
  {
    id: "2",
    title: "Hướng dẫn bán hàng mới",
    description: "Quy trình bán hàng cập nhật cho năm 2024",
    fileName: "huong-dan-ban-hang-2024.docx",
    fileSize: 1.8 * 1024 * 1024,
    fileType: "docx",
    tags: ["hướng dẫn", "bán hàng", "quy trình"],
    category: "Hướng dẫn",
    author: "Trần Thị B",
    createdAt: "2024-12-14T14:20:00Z",
    updatedAt: "2024-12-14T14:20:00Z",
    downloadCount: 32,
    version: "2.1",
    status: "published",
    department: "Sales",
  },
  {
    id: "3",
    title: "Chính sách khuyến mãi tháng 12",
    description: "Các chương trình khuyến mãi đặc biệt cuối năm",
    fileName: "khuyen-mai-thang-12.pptx",
    fileSize: 5.2 * 1024 * 1024,
    fileType: "pptx",
    tags: ["khuyến mãi", "tháng 12", "cuối năm"],
    category: "Marketing",
    author: "Lê Văn C",
    createdAt: "2024-12-13T09:15:00Z",
    updatedAt: "2024-12-13T09:15:00Z",
    downloadCount: 67,
    version: "1.2",
    status: "published",
    department: "Marketing",
  },
]

export function DocumentLibrary() {
  const { user, canAccess } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showUploadDialog, setShowUploadDialog] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredDocuments = mockDocuments.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === "all" || doc.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const categories = ["all", ...Array.from(new Set(mockDocuments.map((doc) => doc.category)))]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Thư viện tài liệu</h1>
          <p className="text-gray-600">Quản lý và tìm kiếm tài liệu bán hàng</p>
        </div>

        {canAccess("documents", "create") && (
          <Button onClick={() => setShowUploadDialog(true)} className="bg-blue-600 hover:bg-blue-700">
            <Upload className="mr-2 h-4 w-4" />
            Tải lên tài liệu
          </Button>
        )}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Tìm kiếm tài liệu, thẻ, tác giả..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Bộ lọc
          </Button>

          <div className="flex border rounded-md">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className="rounded-r-none"
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="rounded-l-none"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList>
          {categories.map((category) => (
            <TabsTrigger key={category} value={category}>
              {category === "all" ? "Tất cả" : category}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Documents */}
      <div className="space-y-4">
        {filteredDocuments.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Không tìm thấy tài liệu</h3>
              <p className="text-gray-500 text-center mb-4">
                {searchQuery ? "Thử tìm kiếm với từ khóa khác" : "Chưa có tài liệu nào trong danh mục này"}
              </p>
              {canAccess("documents", "create") && (
                <Button onClick={() => setShowUploadDialog(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Tải lên tài liệu đầu tiên
                </Button>
              )}
            </CardContent>
          </Card>
        ) : viewMode === "grid" ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredDocuments.map((document) => (
              <DocumentCard key={document.id} document={document} />
            ))}
          </div>
        ) : (
          <DocumentList documents={filteredDocuments} />
        )}
      </div>

      {/* Upload Dialog */}
      <UploadDialog open={showUploadDialog} onOpenChange={setShowUploadDialog} />
    </div>
  )
}
