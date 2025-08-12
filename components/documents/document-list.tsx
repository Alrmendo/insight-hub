"use client"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { FileText, Download, Eye, MoreHorizontal, File, Presentation, Globe } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import type { Document } from "@/types/documents"

interface DocumentListProps {
  documents: Document[]
}

const fileTypeIcons = {
  pdf: FileText,
  docx: File,
  pptx: Presentation,
  html: Globe,
}

export function DocumentList({ documents }: DocumentListProps) {
  const { canAccess } = useAuth()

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

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tài liệu</TableHead>
            <TableHead>Danh mục</TableHead>
            <TableHead>Tác giả</TableHead>
            <TableHead>Ngày tạo</TableHead>
            <TableHead>Kích thước</TableHead>
            <TableHead>Lượt tải</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {documents.map((document) => {
            const IconComponent = fileTypeIcons[document.fileType as keyof typeof fileTypeIcons] || FileText

            return (
              <TableRow key={document.id} className="hover:bg-gray-50">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <IconComponent className="h-5 w-5 text-blue-500" />
                    <div className="min-w-0">
                      <p className="font-medium truncate">{document.title}</p>
                      <p className="text-sm text-gray-500 truncate">{document.fileName}</p>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  <Badge variant="outline" className="text-xs">
                    {document.category}
                  </Badge>
                </TableCell>

                <TableCell>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-xs">{document.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{document.author}</span>
                  </div>
                </TableCell>

                <TableCell className="text-sm text-gray-500">{formatDate(document.createdAt)}</TableCell>

                <TableCell className="text-sm text-gray-500">{formatFileSize(document.fileSize)}</TableCell>

                <TableCell className="text-sm text-gray-500">{document.downloadCount}</TableCell>

                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="mr-2 h-4 w-4" />
                        Xem trước
                      </DropdownMenuItem>
                      {canAccess("documents", "download") && (
                        <DropdownMenuItem>
                          <Download className="mr-2 h-4 w-4" />
                          Tải xuống
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuSeparator />
                      {canAccess("documents", "update") && <DropdownMenuItem>Chỉnh sửa</DropdownMenuItem>}
                      {canAccess("documents", "share") && <DropdownMenuItem>Chia sẻ</DropdownMenuItem>}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
