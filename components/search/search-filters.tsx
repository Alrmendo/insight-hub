"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { CalendarIcon, X } from "lucide-react"
import { format } from "date-fns"
import { vi } from "date-fns/locale"
import type { DocumentFilter } from "@/types/documents"

interface SearchFiltersProps {
  filters: DocumentFilter
  onFiltersChange: (filters: DocumentFilter) => void
  onSearch: () => void
}

const categories = ["Bảng giá", "Hướng dẫn", "Marketing", "Chính sách", "Báo cáo", "Khuyến mãi", "Sản phẩm"]
const departments = ["Sales", "Marketing", "Support", "Management", "IT", "HR"]
const fileTypes = [
  { value: "pdf", label: "PDF" },
  { value: "docx", label: "Word" },
  { value: "pptx", label: "PowerPoint" },
  { value: "html", label: "HTML" },
]
const commonTags = [
  "giá cả",
  "sản phẩm",
  "khuyến mãi",
  "hướng dẫn",
  "bán hàng",
  "chính sách",
  "bảo hành",
  "hỗ trợ",
  "iPhone",
  "laptop",
  "Dell",
  "Apple",
]

export function SearchFilters({ filters, onFiltersChange, onSearch }: SearchFiltersProps) {
  const [customTag, setCustomTag] = useState("")

  const updateFilter = (key: keyof DocumentFilter, value: any) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const addTag = (tag: string) => {
    const currentTags = filters.tags || []
    if (!currentTags.includes(tag)) {
      updateFilter("tags", [...currentTags, tag])
    }
  }

  const removeTag = (tag: string) => {
    const currentTags = filters.tags || []
    updateFilter(
      "tags",
      currentTags.filter((t) => t !== tag),
    )
  }

  const addCustomTag = () => {
    if (customTag.trim()) {
      addTag(customTag.trim())
      setCustomTag("")
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Bộ lọc nâng cao</CardTitle>
        <CardDescription>Tùy chỉnh các tiêu chí tìm kiếm</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Category Filter */}
        <div className="space-y-2">
          <Label>Danh mục</Label>
          <Select
            value={filters.category || "all"}
            onValueChange={(value) => updateFilter("category", value || undefined)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Chọn danh mục" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả danh mục</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Department Filter */}
        <div className="space-y-2">
          <Label>Phòng ban</Label>
          <Select
            value={filters.department || "all"}
            onValueChange={(value) => updateFilter("department", value || undefined)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Chọn phòng ban" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả phòng ban</SelectItem>
              {departments.map((dept) => (
                <SelectItem key={dept} value={dept}>
                  {dept}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* File Type Filter */}
        <div className="space-y-2">
          <Label>Loại file</Label>
          <Select
            value={filters.fileType || "all"}
            onValueChange={(value) => updateFilter("fileType", value || undefined)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Chọn loại file" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả loại file</SelectItem>
              {fileTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Author Filter */}
        <div className="space-y-2">
          <Label>Tác giả</Label>
          <Input
            placeholder="Nhập tên tác giả"
            value={filters.author || ""}
            onChange={(e) => updateFilter("author", e.target.value || undefined)}
          />
        </div>

        {/* Tags Filter */}
        <div className="space-y-3">
          <Label>Thẻ</Label>

          {/* Selected Tags */}
          {filters.tags && filters.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {filters.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                  <X className="ml-1 h-3 w-3 cursor-pointer" onClick={() => removeTag(tag)} />
                </Badge>
              ))}
            </div>
          )}

          {/* Common Tags */}
          <div className="space-y-2">
            <Label className="text-sm text-gray-600">Thẻ phổ biến:</Label>
            <div className="flex flex-wrap gap-1">
              {commonTags.map((tag) => (
                <Badge
                  key={tag}
                  variant={filters.tags?.includes(tag) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => (filters.tags?.includes(tag) ? removeTag(tag) : addTag(tag))}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Custom Tag Input */}
          <div className="flex gap-2">
            <Input
              placeholder="Thêm thẻ tùy chỉnh"
              value={customTag}
              onChange={(e) => setCustomTag(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addCustomTag()}
            />
            <Button variant="outline" onClick={addCustomTag}>
              Thêm
            </Button>
          </div>
        </div>

        {/* Date Range Filter */}
        <div className="space-y-3">
          <Label>Khoảng thời gian</Label>
          <div className="grid grid-cols-2 gap-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="justify-start text-left font-normal bg-transparent">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filters.dateRange?.from ? format(filters.dateRange.from, "dd/MM/yyyy", { locale: vi }) : "Từ ngày"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={filters.dateRange?.from}
                  onSelect={(date) =>
                    updateFilter("dateRange", {
                      ...filters.dateRange,
                      from: date || new Date(),
                    })
                  }
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="justify-start text-left font-normal bg-transparent">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filters.dateRange?.to ? format(filters.dateRange.to, "dd/MM/yyyy", { locale: vi }) : "Đến ngày"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={filters.dateRange?.to}
                  onSelect={(date) =>
                    updateFilter("dateRange", {
                      ...filters.dateRange,
                      to: date || new Date(),
                    })
                  }
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-4 border-t">
          <Button onClick={onSearch} className="flex-1">
            Áp dụng bộ lọc
          </Button>
          <Button variant="outline" onClick={() => onFiltersChange({})}>
            Xóa bộ lọc
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
