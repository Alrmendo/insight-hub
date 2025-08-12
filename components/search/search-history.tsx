"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Bookmark, Trash2, Search } from "lucide-react"
import type { SearchQuery } from "@/types/search"

interface SearchHistoryProps {
  history: SearchQuery[]
  savedSearches: SearchQuery[]
  onLoadSearch: (search: SearchQuery) => void
  onClearHistory: () => void
}

export function SearchHistory({ history, savedSearches, onLoadSearch, onClearHistory }: SearchHistoryProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getSearchSummary = (search: SearchQuery) => {
    if (search.query) return search.query
    if (search.filters.category) return `Danh mục: ${search.filters.category}`
    if (search.filters.tags?.length) return `Thẻ: ${search.filters.tags[0]}`
    return "Tìm kiếm nâng cao"
  }

  return (
    <div className="space-y-4">
      {/* Saved Searches */}
      {savedSearches.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bookmark className="h-4 w-4" />
                <CardTitle className="text-base">Tìm kiếm đã lưu</CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {savedSearches.slice(0, 5).map((search) => (
              <div key={search.id} className="space-y-2">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-left h-auto p-2"
                  onClick={() => onLoadSearch(search)}
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{search.name || getSearchSummary(search)}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-500">{formatDate(search.timestamp)}</span>
                      <Badge variant="outline" className="text-xs">
                        {search.resultCount} kết quả
                      </Badge>
                    </div>
                  </div>
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Search History */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <CardTitle className="text-base">Lịch sử tìm kiếm</CardTitle>
            </div>
            {history.length > 0 && (
              <Button variant="ghost" size="sm" onClick={onClearHistory}>
                <Trash2 className="h-3 w-3" />
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <div className="text-center py-4">
              <Search className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-500">Chưa có lịch sử tìm kiếm</p>
            </div>
          ) : (
            <div className="space-y-2">
              {history.slice(0, 10).map((search) => (
                <div key={search.id} className="space-y-2">
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-left h-auto p-2"
                    onClick={() => onLoadSearch(search)}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{getSearchSummary(search)}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500">{formatDate(search.timestamp)}</span>
                        <Badge variant="outline" className="text-xs">
                          {search.resultCount} kết quả
                        </Badge>
                      </div>
                    </div>
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Filters */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Tìm kiếm nhanh</CardTitle>
          <CardDescription className="text-sm">Các bộ lọc phổ biến</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start bg-transparent"
            onClick={() =>
              onLoadSearch({
                id: "quick-recent",
                query: "",
                filters: { dateRange: { from: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), to: new Date() } },
                timestamp: new Date().toISOString(),
                resultCount: 0,
              })
            }
          >
            Tài liệu tuần này
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start bg-transparent"
            onClick={() =>
              onLoadSearch({
                id: "quick-popular",
                query: "",
                filters: {},
                timestamp: new Date().toISOString(),
                resultCount: 0,
              })
            }
          >
            Tài liệu phổ biến
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start bg-transparent"
            onClick={() =>
              onLoadSearch({
                id: "quick-guides",
                query: "",
                filters: { category: "Hướng dẫn" },
                timestamp: new Date().toISOString(),
                resultCount: 0,
              })
            }
          >
            Hướng dẫn bán hàng
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
