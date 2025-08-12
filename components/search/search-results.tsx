"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { DocumentCard } from "@/components/documents/document-card"
import { FileText, Search, Clock } from "lucide-react"
import type { Document } from "@/types/documents"

interface SearchResultsProps {
  results: Document[]
  query: string
  isLoading: boolean
  onSearch: () => void
}

export function SearchResults({ results, query, isLoading, onSearch }: SearchResultsProps) {
  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <Search className="h-8 w-8 text-gray-400 mx-auto mb-4 animate-pulse" />
            <p className="text-gray-500">Đang tìm kiếm...</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!query && results.length === 0) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Bắt đầu tìm kiếm</h3>
            <p className="text-gray-500 mb-4">Nhập từ khóa hoặc sử dụng bộ lọc để tìm tài liệu</p>
            <Button onClick={onSearch}>Tìm kiếm</Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (results.length === 0) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Không tìm thấy kết quả</h3>
            <p className="text-gray-500 mb-4">Không có tài liệu nào phù hợp với tiêu chí tìm kiếm của bạn</p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>Gợi ý:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Kiểm tra lại chính tả</li>
                <li>Thử sử dụng từ khóa khác</li>
                <li>Giảm bớt các bộ lọc</li>
                <li>Tìm kiếm với từ khóa tổng quát hơn</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Group results by relevance/category for better organization
  const groupedResults = results.reduce(
    (groups, doc) => {
      const category = doc.category
      if (!groups[category]) {
        groups[category] = []
      }
      groups[category].push(doc)
      return groups
    },
    {} as Record<string, Document[]>,
  )

  return (
    <div className="space-y-6">
      {/* Results Summary */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Kết quả tìm kiếm</CardTitle>
              <CardDescription>
                Tìm thấy {results.length} tài liệu
                {query && ` cho "${query}"`}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Clock className="h-4 w-4" />
              <span>Cập nhật vừa xong</span>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Results by Category */}
      {Object.entries(groupedResults).map(([category, docs]) => (
        <div key={category} className="space-y-4">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold text-gray-900">{category}</h3>
            <Badge variant="secondary">{docs.length}</Badge>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {docs.map((document) => (
              <DocumentCard key={document.id} document={document} />
            ))}
          </div>

          {Object.keys(groupedResults).length > 1 && <Separator />}
        </div>
      ))}

      {/* Search Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Thống kê tìm kiếm</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">{results.length}</div>
              <div className="text-sm text-gray-500">Tài liệu</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">{Object.keys(groupedResults).length}</div>
              <div className="text-sm text-gray-500">Danh mục</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-600">
                {results.reduce((sum, doc) => sum + doc.downloadCount, 0)}
              </div>
              <div className="text-sm text-gray-500">Lượt tải</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">{new Set(results.map((doc) => doc.author)).size}</div>
              <div className="text-sm text-gray-500">Tác giả</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
