"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { History, Download, Eye, RotateCcw, GitBranch } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"

interface DocumentVersionsProps {
  documentId: string
  currentVersion: string
}

interface Version {
  id: string
  version: string
  author: string
  createdAt: string
  changes: string
  fileSize: number
  isCurrent: boolean
}

const mockVersions: Version[] = [
  {
    id: "v1.0",
    version: "1.0",
    author: "Nguyễn Văn A",
    createdAt: "2024-12-15T10:30:00Z",
    changes: "Phiên bản đầu tiên - Bảng giá Q4 2024",
    fileSize: 2.5 * 1024 * 1024,
    isCurrent: true,
  },
  {
    id: "v0.9",
    version: "0.9",
    author: "Nguyễn Văn A",
    createdAt: "2024-12-14T16:20:00Z",
    changes: "Cập nhật giá iPhone 15 Pro Max, thêm chương trình khuyến mãi Black Friday",
    fileSize: 2.3 * 1024 * 1024,
    isCurrent: false,
  },
  {
    id: "v0.8",
    version: "0.8",
    author: "Trần Thị B",
    createdAt: "2024-12-13T14:15:00Z",
    changes: "Bổ sung thông tin bảo hành, cập nhật chính sách đổi trả",
    fileSize: 2.1 * 1024 * 1024,
    isCurrent: false,
  },
  {
    id: "v0.7",
    version: "0.7",
    author: "Lê Văn C",
    createdAt: "2024-12-12T09:45:00Z",
    changes: "Thêm bảng giá phụ kiện, cập nhật thông tin liên hệ",
    fileSize: 1.9 * 1024 * 1024,
    isCurrent: false,
  },
]

export function DocumentVersions({ documentId, currentVersion }: DocumentVersionsProps) {
  const { canAccess } = useAuth()
  const [versions] = useState<Version[]>(mockVersions)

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

  const handleRestore = (version: Version) => {
    console.log("Restoring version:", version.version)
    // In real app, this would call API to restore version
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                Lịch sử phiên bản
              </CardTitle>
              <CardDescription>Theo dõi và quản lý các phiên bản của tài liệu</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <GitBranch className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-500">{versions.length} phiên bản</span>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Version Timeline */}
      <div className="space-y-4">
        {versions.map((version, index) => (
          <Card key={version.id} className={version.isCurrent ? "border-blue-200 bg-blue-50/50" : ""}>
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                {/* Timeline indicator */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      version.isCurrent ? "bg-blue-500" : "bg-gray-300"
                    } border-2 border-white shadow`}
                  />
                  {index < versions.length - 1 && <div className="w-px h-16 bg-gray-200 mt-2" />}
                </div>

                {/* Version info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">Phiên bản {version.version}</h3>
                      {version.isCurrent && <Badge variant="default">Hiện tại</Badge>}
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Xem
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-1" />
                        Tải
                      </Button>
                      {!version.isCurrent && canAccess("documents", "version") && (
                        <Button variant="outline" size="sm" onClick={() => handleRestore(version)}>
                          <RotateCcw className="h-4 w-4 mr-1" />
                          Khôi phục
                        </Button>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-700 mb-3">{version.changes}</p>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-xs">{version.author.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span>{version.author}</span>
                    </div>
                    <span>•</span>
                    <span>{formatDate(version.createdAt)}</span>
                    <span>•</span>
                    <span>{formatFileSize(version.fileSize)}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Version Comparison */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">So sánh phiên bản</CardTitle>
          <CardDescription>Xem sự khác biệt giữa các phiên bản</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Phiên bản cũ</label>
              <select className="w-full mt-1 p-2 border rounded-md">
                {versions
                  .filter((v) => !v.isCurrent)
                  .map((version) => (
                    <option key={version.id} value={version.version}>
                      v{version.version} - {formatDate(version.createdAt)}
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Phiên bản mới</label>
              <select className="w-full mt-1 p-2 border rounded-md">
                <option value={currentVersion}>v{currentVersion} (Hiện tại)</option>
              </select>
            </div>
          </div>
          <Button className="mt-4">So sánh</Button>
        </CardContent>
      </Card>
    </div>
  )
}
