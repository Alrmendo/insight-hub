"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DocumentCard } from "./document-card"
import { FileText, TrendingUp, Calendar, Tag } from "lucide-react"
import type { Document } from "@/types/documents"

interface RelatedDocumentsProps {
  document: Document
}

// Mock related documents
const mockRelatedDocuments: Document[] = [
  {
    id: "2",
    title: "Hướng dẫn bán hàng iPhone 15",
    description: "Quy trình bán hàng chi tiết cho sản phẩm iPhone 15 series",
    fileName: "huong-dan-ban-hang-iphone15.docx",
    fileSize: 1.8 * 1024 * 1024,
    fileType: "docx",
    tags: ["hướng dẫn", "bán hàng", "iPhone", "Apple"],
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
    title: "Chính sách bảo hành Q4 2024",
    description: "Chính sách bảo hành cập nhật cho quý 4",
    fileName: "chinh-sach-bao-hanh-q4.pdf",
    fileSize: 1.2 * 1024 * 1024,
    fileType: "pdf",
    tags: ["bảo hành", "chính sách", "Q4"],
    category: "Chính sách",
    author: "Lê Văn C",
    createdAt: "2024-12-13T09:15:00Z",
    updatedAt: "2024-12-13T09:15:00Z",
    downloadCount: 28,
    version: "1.0",
    status: "published",
    department: "Support",
  },
]

export function RelatedDocuments({ document }: RelatedDocumentsProps) {
  const relatedByTags = mockRelatedDocuments.filter((doc) => doc.tags.some((tag) => document.tags.includes(tag)))

  const relatedByCategory = mockRelatedDocuments.filter(
    (doc) => doc.category === document.category && doc.id !== document.id,
  )

  const relatedByAuthor = mockRelatedDocuments.filter((doc) => doc.author === document.author && doc.id !== document.id)

  const popularDocuments = mockRelatedDocuments.sort((a, b) => b.downloadCount - a.downloadCount).slice(0, 3)

  return (
    <div className="space-y-6">
      {/* Related by Tags */}
      {relatedByTags.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Tag className="h-5 w-5" />
              Tài liệu cùng thẻ
            </CardTitle>
            <CardDescription>Tài liệu có chung thẻ với tài liệu hiện tại</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              {relatedByTags.map((doc) => (
                <DocumentCard key={doc.id} document={doc} />
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Related by Category */}
      {relatedByCategory.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Cùng danh mục
            </CardTitle>
            <CardDescription>Tài liệu khác trong danh mục "{document.category}"</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              {relatedByCategory.map((doc) => (
                <DocumentCard key={doc.id} document={doc} />
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Popular Documents */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Tài liệu phổ biến
          </CardTitle>
          <CardDescription>Tài liệu được tải xuống nhiều nhất</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {popularDocuments.map((doc, index) => (
              <div key={doc.id} className="flex items-center gap-4 p-3 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full font-semibold text-sm">
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium truncate">{doc.title}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">
                      {doc.category}
                    </Badge>
                    <span className="text-xs text-gray-500">{doc.downloadCount} lượt tải</span>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Xem
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recently Updated */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Cập nhật gần đây
          </CardTitle>
          <CardDescription>Tài liệu được cập nhật trong tuần qua</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockRelatedDocuments
              .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
              .slice(0, 3)
              .map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium truncate">{doc.title}</h4>
                    <p className="text-sm text-gray-500">
                      Cập nhật {new Date(doc.updatedAt).toLocaleDateString("vi-VN")}
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    Xem
                  </Button>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
