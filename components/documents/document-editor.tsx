"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { X, Save, Eye, Undo, Redo, Bold, Italic, List, Link } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import type { Document } from "@/types/documents"

interface DocumentEditorProps {
  document: Document
  onClose: () => void
}

export function DocumentEditor({ document, onClose }: DocumentEditorProps) {
  const { toast } = useToast()
  const [title, setTitle] = useState(document.title)
  const [description, setDescription] = useState(document.description)
  const [tags, setTags] = useState<string[]>(document.tags)
  const [content, setContent] = useState(`# ${document.title}

${document.description}

## Nội dung chính

Đây là nội dung của tài liệu. Bạn có thể chỉnh sửa trực tiếp tại đây.

### Các tính năng chỉnh sửa:
- **In đậm** và *in nghiêng*
- Danh sách có thứ tự và không thứ tự
- [Liên kết](https://example.com)
- Và nhiều tính năng khác

## Kết luận

Tài liệu này cung cấp thông tin chi tiết về sản phẩm và dịch vụ.`)
  const [newTag, setNewTag] = useState("")
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)

    // Simulate save operation
    await new Promise((resolve) => setTimeout(resolve, 1000))

    toast({
      title: "Đã lưu thành công",
      description: "Tài liệu đã được cập nhật",
    })

    setIsSaving(false)
    onClose()
  }

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()])
      setNewTag("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove))
  }

  const insertMarkdown = (syntax: string) => {
    // Simple markdown insertion - in real app would be more sophisticated
    setContent(content + syntax)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Chỉnh sửa tài liệu</h1>
          <p className="text-gray-600">Chỉnh sửa trực tuyến với Markdown</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={onClose}>
            <X className="h-4 w-4 mr-2" />
            Hủy
          </Button>
          <Button onClick={handleSave} disabled={isSaving}>
            <Save className="h-4 w-4 mr-2" />
            {isSaving ? "Đang lưu..." : "Lưu"}
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Editor */}
        <div className="lg:col-span-2 space-y-4">
          {/* Toolbar */}
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center gap-2 flex-wrap">
                <Button variant="outline" size="sm" onClick={() => insertMarkdown("**text**")}>
                  <Bold className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => insertMarkdown("*text*")}>
                  <Italic className="h-4 w-4" />
                </Button>
                <Separator orientation="vertical" className="h-6" />
                <Button variant="outline" size="sm" onClick={() => insertMarkdown("\n- ")}>
                  <List className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => insertMarkdown("[text](url)")}>
                  <Link className="h-4 w-4" />
                </Button>
                <Separator orientation="vertical" className="h-6" />
                <Button variant="outline" size="sm">
                  <Undo className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Redo className="h-4 w-4" />
                </Button>
                <Separator orientation="vertical" className="h-6" />
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  Xem trước
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Content Editor */}
          <Card>
            <CardHeader>
              <CardTitle>Nội dung</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[500px] font-mono text-sm"
                placeholder="Nhập nội dung tài liệu bằng Markdown..."
              />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Document Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Thông tin tài liệu</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Tiêu đề</label>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Tiêu đề tài liệu" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Mô tả</label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Mô tả ngắn về tài liệu"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Tags */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Thẻ</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-wrap gap-1">
                {tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                    <X className="ml-1 h-3 w-3 cursor-pointer" onClick={() => removeTag(tag)} />
                  </Badge>
                ))}
              </div>

              <div className="flex gap-2">
                <Input
                  placeholder="Thêm thẻ"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addTag()}
                />
                <Button variant="outline" onClick={addTag}>
                  Thêm
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Version Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Phiên bản</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Phiên bản hiện tại:</span>
                <Badge variant="outline">{document.version}</Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span>Phiên bản mới:</span>
                <Badge>1.1</Badge>
              </div>
              <p className="text-xs text-gray-500 mt-2">Lưu sẽ tạo phiên bản mới và lưu trữ phiên bản cũ</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
