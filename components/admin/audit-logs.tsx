"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Activity, AlertTriangle, Info, CheckCircle } from "lucide-react"

interface AuditLog {
  id: string
  timestamp: string
  userId: string
  userName: string
  action: string
  resource: string
  resourceId: string
  details: string
  ipAddress: string
  userAgent: string
  status: "success" | "warning" | "error" | "info"
  category: "auth" | "document" | "user" | "system" | "permission"
}

const mockAuditLogs: AuditLog[] = [
  {
    id: "1",
    timestamp: "2024-12-15T14:30:00Z",
    userId: "1",
    userName: "Nguyễn Văn A",
    action: "document.download",
    resource: "document",
    resourceId: "doc-123",
    details: "Tải xuống tài liệu 'Bảng giá Q4 2024'",
    ipAddress: "192.168.1.100",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    status: "success",
    category: "document",
  },
  {
    id: "2",
    timestamp: "2024-12-15T14:25:00Z",
    userId: "2",
    userName: "Trần Thị B",
    action: "user.login",
    resource: "auth",
    resourceId: "user-2",
    details: "Đăng nhập thành công",
    ipAddress: "192.168.1.101",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
    status: "success",
    category: "auth",
  },
  {
    id: "3",
    timestamp: "2024-12-15T14:20:00Z",
    userId: "3",
    userName: "Lê Văn C",
    action: "document.create",
    resource: "document",
    resourceId: "doc-124",
    details: "Tạo tài liệu mới 'Hướng dẫn bán hàng iPhone 15'",
    ipAddress: "192.168.1.102",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    status: "success",
    category: "document",
  },
  {
    id: "4",
    timestamp: "2024-12-15T14:15:00Z",
    userId: "4",
    userName: "Phạm Thị D",
    action: "auth.failed_login",
    resource: "auth",
    resourceId: "user-4",
    details: "Đăng nhập thất bại - Sai mật khẩu",
    ipAddress: "192.168.1.103",
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15",
    status: "warning",
    category: "auth",
  },
  {
    id: "5",
    timestamp: "2024-12-15T14:10:00Z",
    userId: "1",
    userName: "Nguyễn Văn A",
    action: "user.create",
    resource: "user",
    resourceId: "user-5",
    details: "Tạo tài khoản mới cho 'Hoàng Văn E'",
    ipAddress: "192.168.1.100",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    status: "success",
    category: "user",
  },
  {
    id: "6",
    timestamp: "2024-12-15T14:05:00Z",
    userId: "2",
    userName: "Trần Thị B",
    action: "permission.update",
    resource: "permission",
    resourceId: "role-sales-rep",
    details: "Cập nhật quyền cho vai trò Sales Rep",
    ipAddress: "192.168.1.101",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
    status: "info",
    category: "permission",
  },
  {
    id: "7",
    timestamp: "2024-12-15T14:00:00Z",
    userId: "system",
    userName: "System",
    action: "system.backup",
    resource: "system",
    resourceId: "backup-001",
    details: "Sao lưu dữ liệu tự động",
    ipAddress: "127.0.0.1",
    userAgent: "System/1.0",
    status: "success",
    category: "system",
  },
  {
    id: "8",
    timestamp: "2024-12-15T13:55:00Z",
    userId: "3",
    userName: "Lê Văn C",
    action: "document.delete",
    resource: "document",
    resourceId: "doc-122",
    details: "Xóa tài liệu 'Bảng giá cũ Q3 2024'",
    ipAddress: "192.168.1.102",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    status: "warning",
    category: "document",
  },
]

export function AuditLogs() {
  const [logs, setLogs] = useState<AuditLog[]>(mockAuditLogs)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [dateFrom, setDateFrom] = useState<Date>()
  const [dateTo, setDateTo] = useState<Date>()

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = selectedCategory === "all" || log.category === selectedCategory
    const matchesStatus = selectedStatus === "all" || log.status === selectedStatus

    const logDate = new Date(log.timestamp)
    const matchesDateFrom = !dateFrom || logDate >= dateFrom
    const matchesDateTo = !dateTo || logDate <= dateTo

    return matchesSearch && matchesCategory && matchesStatus && matchesDateFrom && matchesDateTo
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "error":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case "info":
        return <Info className="h-4 w-4 text-blue-500" />
      default:
        return <Activity className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "bg-green-100 text-green-800"
      case "warning":
        return "bg-yellow-100 text-yellow-800"
      case "error":
        return "bg-red-100 text-red-800"
      case "info":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCategoryLabel = (category: string) => {
    const labels = {
      auth: "Xác thực",
      document: "Tài liệu",
      user: "Người dùng",
      system: "Hệ thống",
      permission: "Phân quyền",
    }
    return labels[category as keyof typeof labels] || category
  }

  const exportLogs = () => {
    // In real app, this would generate and download a CSV/Excel file
    console.log("Exporting logs:", filteredLogs)
  }

  const logStats = {
    total: logs.length,
    success: logs.filter((l) => l.status === "success").length,
    warning: logs.filter((l) => l.status === "warning").length,
    error: logs.filter((l) => l.status === "error").length,
    info: logs.filter((l) => l.status === "info").length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Nhật ký hệ thống</h1>
          <p className="text-gray-600">Theo dõi và kiểm tra các hoạt động trong hệ thống</p>
        </div>

        <Button onClick={exportLogs}>
          <Download className="mr-2 h-4 w-4" />
          Xuất báo cáo
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">{logStats.total}</p>
                <p className="text-sm text-gray-500">Tổng sự kiện</p>
              </div>
              <Activity className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-green-600">{logStats.success}</p>
                <p className="text-sm text-gray-500">Thành công</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-yellow-600">{logStats.warning}</p>
                <p className="text-sm text-gray-500">Cảnh báo</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-red-600">{logStats.error}</p>
                <p className="text-sm text-gray-500">Lỗi</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-blue-600">{logStats.info}</p>
                <p className="text-sm text-gray-500">Thông tin</p>
              </div>
              <Info className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <label className="text-sm font-medium">Tìm kiếm</label>
              <input
                type="text"
                placeholder="Tìm theo người dùng, hành động..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Danh mục</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="all">Tất cả</option>
                <option value="auth">Xác thực</option>
                <option value="document">Tài liệu</option>
                <option value="user">Người dùng</option>
                <option value="system">Hệ thống</option>
                <option value="permission">Phân quyền</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Trạng thái</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="all">Tất cả</option>
                <option value="success">Thành công</option>
                <option value="warning">Cảnh báo</option>
                <option value="error">Lỗi</option>
                <option value="info">Thông tin</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Từ ngày</label>
              <input
                type="date"
                value={dateFrom?.toISOString().split("T")[0] || ""}
                onChange={(e) => setDateFrom(e.target.value ? new Date(e.target.value) : undefined)}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Logs Table */}
      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Thời gian</th>
                  <th className="text-left py-3 px-4">Người dùng</th>
                  <th className="text-left py-3 px-4">Hành động</th>
                  <th className="text-left py-3 px-4">Chi tiết</th>
                  <th className="text-left py-3 px-4">Danh mục</th>
                  <th className="text-left py-3 px-4">Trạng thái</th>
                  <th className="text-left py-3 px-4">IP</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-600">{formatDate(log.timestamp)}</td>
                    <td className="py-3 px-4 font-medium">{log.userName}</td>
                    <td className="py-3 px-4 font-mono text-xs">{log.action}</td>
                    <td className="py-3 px-4 max-w-xs truncate">{log.details}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        {getCategoryLabel(log.category)}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(log.status)}
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(log.status)}`}
                        >
                          {log.status}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-500 font-mono text-xs">{log.ipAddress}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredLogs.length === 0 && (
              <div className="text-center py-8 text-gray-500">Không tìm thấy nhật ký nào phù hợp với bộ lọc</div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
