"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { SearchFilters } from "./search-filters"
import { SearchResults } from "./search-results"
import { SearchHistory } from "./search-history"
import { Search, Filter, X, Bookmark } from "lucide-react"
import type { Document, DocumentFilter } from "@/types/documents"
import type { SearchQuery } from "@/types/search"

// Mock data - in real app this would come from API
const mockDocuments: Document[] = [
  {
    id: "1",
    title: "Bảng giá sản phẩm Q4 2024",
    description: "Bảng giá chi tiết cho tất cả sản phẩm trong quý 4 với các chương trình khuyến mãi đặc biệt",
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
  },
  {
    id: "2",
    title: "Hướng dẫn bán hàng điện thoại iPhone 15",
    description: "Quy trình bán hàng chi tiết cho sản phẩm iPhone 15 series với các tính năng mới",
    fileName: "huong-dan-ban-hang-iphone15.docx",
    fileSize: 1.8 * 1024 * 1024,
    fileType: "docx",
    tags: ["hướng dẫn", "bán hàng", "iPhone", "điện thoại", "Apple"],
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
    title: "Chính sách bảo hành laptop Dell",
    description: "Chính sách bảo hành và hỗ trợ kỹ thuật cho các dòng laptop Dell",
    fileName: "chinh-sach-bao-hanh-dell.pdf",
    fileSize: 3.2 * 1024 * 1024,
    fileType: "pdf",
    tags: ["bảo hành", "laptop", "Dell", "chính sách", "hỗ trợ"],
    category: "Chính sách",
    author: "Lê Văn C",
    createdAt: "2024-12-13T09:15:00Z",
    updatedAt: "2024-12-13T09:15:00Z",
    downloadCount: 67,
    version: "1.2",
    status: "published",
    department: "Support",
  },
  {
    id: "4",
    title: "Khuyến mãi Black Friday 2024",
    description: "Chương trình khuyến mãi Black Friday với giảm giá lên đến 50% cho tất cả sản phẩm",
    fileName: "khuyen-mai-black-friday-2024.pptx",
    fileSize: 5.8 * 1024 * 1024,
    fileType: "pptx",
    tags: ["khuyến mãi", "Black Friday", "giảm giá", "2024"],
    category: "Marketing",
    author: "Phạm Thị D",
    createdAt: "2024-11-20T16:45:00Z",
    updatedAt: "2024-11-20T16:45:00Z",
    downloadCount: 123,
    version: "1.0",
    status: "published",
    department: "Marketing",
  },
]

export function AdvancedSearch() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState<DocumentFilter>({})
  const [showFilters, setShowFilters] = useState(false)
  const [searchResults, setSearchResults] = useState<Document[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [searchHistory, setSearchHistory] = useState<SearchQuery[]>([])
  const [savedSearches, setSavedSearches] = useState<SearchQuery[]>([])

  // Load search history from localStorage
  useEffect(() => {
    const history = localStorage.getItem("search-history")
    if (history) {
      setSearchHistory(JSON.parse(history))
    }
    const saved = localStorage.getItem("saved-searches")
    if (saved) {
      setSavedSearches(JSON.parse(saved))
    }
  }, [])

  const performSearch = async () => {
    if (!searchQuery.trim() && Object.keys(filters).length === 0) return

    setIsSearching(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Filter documents based on search query and filters
    const results = mockDocuments.filter((doc) => {
      // Text search
      const matchesText =
        !searchQuery.trim() ||
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        doc.author.toLowerCase().includes(searchQuery.toLowerCase())

      // Category filter
      const matchesCategory = !filters.category || doc.category === filters.category

      // Tags filter
      const matchesTags = !filters.tags?.length || filters.tags.some((tag) => doc.tags.includes(tag))

      // Author filter
      const matchesAuthor = !filters.author || doc.author.includes(filters.author)

      // Department filter
      const matchesDepartment = !filters.department || doc.department === filters.department

      // File type filter
      const matchesFileType = !filters.fileType || doc.fileType === filters.fileType

      // Date range filter
      const matchesDateRange =
        !filters.dateRange ||
        (new Date(doc.createdAt) >= filters.dateRange.from && new Date(doc.createdAt) <= filters.dateRange.to)

      return (
        matchesText &&
        matchesCategory &&
        matchesTags &&
        matchesAuthor &&
        matchesDepartment &&
        matchesFileType &&
        matchesDateRange
      )
    })

    setSearchResults(results)
    setIsSearching(false)

    // Add to search history
    const newQuery: SearchQuery = {
      id: Date.now().toString(),
      query: searchQuery,
      filters,
      timestamp: new Date().toISOString(),
      resultCount: results.length,
    }

    const updatedHistory = [newQuery, ...searchHistory.slice(0, 9)] // Keep last 10
    setSearchHistory(updatedHistory)
    localStorage.setItem("search-history", JSON.stringify(updatedHistory))
  }

  const clearSearch = () => {
    setSearchQuery("")
    setFilters({})
    setSearchResults([])
  }

  const saveSearch = () => {
    if (!searchQuery.trim() && Object.keys(filters).length === 0) return

    const newSavedSearch: SearchQuery = {
      id: Date.now().toString(),
      query: searchQuery,
      filters,
      timestamp: new Date().toISOString(),
      resultCount: searchResults.length,
      name: `Tìm kiếm: ${searchQuery || "Bộ lọc nâng cao"}`,
    }

    const updatedSaved = [newSavedSearch, ...savedSearches]
    setSavedSearches(updatedSaved)
    localStorage.setItem("saved-searches", JSON.stringify(updatedSaved))
  }

  const loadSavedSearch = (savedSearch: SearchQuery) => {
    setSearchQuery(savedSearch.query)
    setFilters(savedSearch.filters)
    performSearch()
  }

  const getActiveFilterCount = () => {
    return Object.values(filters).filter((value) => {
      if (Array.isArray(value)) return value.length > 0
      if (typeof value === "object" && value !== null) return true
      return value !== undefined && value !== ""
    }).length
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Tìm kiếm nâng cao</h1>
        <p className="text-gray-600">Tìm kiếm tài liệu với các bộ lọc chi tiết</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Search and Filters */}
        <div className="lg:col-span-3 space-y-4">
          {/* Search Bar */}
          <Card>
            <CardContent className="p-4">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Tìm kiếm theo tiêu đề, nội dung, thẻ, tác giả..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && performSearch()}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="relative">
                  <Filter className="mr-2 h-4 w-4" />
                  Bộ lọc
                  {getActiveFilterCount() > 0 && (
                    <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs">
                      {getActiveFilterCount()}
                    </Badge>
                  )}
                </Button>
                <Button onClick={performSearch} disabled={isSearching}>
                  {isSearching ? "Đang tìm..." : "Tìm kiếm"}
                </Button>
              </div>

              {/* Active Filters */}
              {(searchQuery || getActiveFilterCount() > 0) && (
                <div className="flex items-center gap-2 mt-3 pt-3 border-t">
                  <span className="text-sm text-gray-500">Đang tìm:</span>
                  {searchQuery && (
                    <Badge variant="secondary">
                      "{searchQuery}"
                      <X className="ml-1 h-3 w-3 cursor-pointer" onClick={() => setSearchQuery("")} />
                    </Badge>
                  )}
                  {filters.category && (
                    <Badge variant="secondary">
                      Danh mục: {filters.category}
                      <X
                        className="ml-1 h-3 w-3 cursor-pointer"
                        onClick={() => setFilters({ ...filters, category: undefined })}
                      />
                    </Badge>
                  )}
                  {filters.tags?.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      Thẻ: {tag}
                      <X
                        className="ml-1 h-3 w-3 cursor-pointer"
                        onClick={() =>
                          setFilters({
                            ...filters,
                            tags: filters.tags?.filter((t) => t !== tag),
                          })
                        }
                      />
                    </Badge>
                  ))}
                  <Button variant="ghost" size="sm" onClick={clearSearch}>
                    <X className="mr-1 h-3 w-3" />
                    Xóa tất cả
                  </Button>
                  <Button variant="ghost" size="sm" onClick={saveSearch}>
                    <Bookmark className="mr-1 h-3 w-3" />
                    Lưu tìm kiếm
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Advanced Filters Panel */}
          {showFilters && <SearchFilters filters={filters} onFiltersChange={setFilters} onSearch={performSearch} />}

          {/* Search Results */}
          <SearchResults results={searchResults} query={searchQuery} isLoading={isSearching} onSearch={performSearch} />
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <SearchHistory
            history={searchHistory}
            savedSearches={savedSearches}
            onLoadSearch={loadSavedSearch}
            onClearHistory={() => {
              setSearchHistory([])
              localStorage.removeItem("search-history")
            }}
          />
        </div>
      </div>
    </div>
  )
}
