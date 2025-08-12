"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Bell,
  BellOff,
  Mail,
  MessageSquare,
  FileText,
  Users,
  Settings,
  Check,
  X,
  Filter,
  MoreVertical,
} from "lucide-react"
import { useAuth } from "@/hooks/use-auth"

interface Notification {
  id: string
  type: "document" | "comment" | "share" | "system" | "user" | "chat"
  title: string
  message: string
  timestamp: Date
  isRead: boolean
  priority: "low" | "medium" | "high"
  actionUrl?: string
  sender?: {
    id: string
    name: string
    avatar?: string
  }
  metadata?: {
    documentId?: string
    documentTitle?: string
    commentId?: string
  }
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "document",
    title: "Tài liệu mới được tải lên",
    message: "Nguyễn Văn A đã tải lên tài liệu 'Bảng giá iPhone 15 Pro Max Q4 2024'",
    timestamp: new Date("2024-12-15T14:30:00Z"),
    isRead: false,
    priority: "medium",
    actionUrl: "/documents/doc-123",
    sender: {
      id: "1",
      name: "Nguyễn Văn A",
    },
    metadata: {
      documentId: "doc-123",
      documentTitle: "Bảng giá iPhone 15 Pro Max Q4 2024",
    },
  },
  {
    id: "2",
    type: "comment",
    title: "Bình luận mới",
    message: "Trần Thị B đã bình luận về tài liệu 'Hướng dẫn bán hàng'",
    timestamp: new Date("2024-12-15T13:45:00Z"),
    isRead: false,
    priority: "low",
    actionUrl: "/documents/doc-124#comment-456",
    sender: {
      id: "2",
      name: "Trần Thị B",
    },
    metadata: {
      documentId: "doc-124",
      documentTitle: "Hướng dẫn bán hàng",
      commentId: "comment-456",
    },
  },
  {
    id: "3",
    type: "share",
    title: "Tài liệu được chia sẻ",
    message: "Lê Văn C đã chia sẻ tài liệu 'Chính sách bảo hành' với bạn",
    timestamp: new Date("2024-12-15T12:20:00Z"),
    isRead: true,
    priority: "medium",
    actionUrl: "/documents/doc-125",
    sender: {
      id: "3",
      name: "Lê Văn C",
    },
    metadata: {
      documentId: "doc-125",
      documentTitle: "Chính sách bảo hành",
    },
  },
  {
    id: "4",
    type: "system",
    title: "Cập nhật hệ thống",
    message: "Hệ thống đã được cập nhật với các tính năng mới. Vui lòng đăng nhập lại.",
    timestamp: new Date("2024-12-15T09:00:00Z"),
    isRead: true,
    priority: "high",
  },
  {
    id: "5",
    type: "user",
    title: "Tài khoản mới",
    message: "Phạm Thị D đã được thêm vào nhóm Sales Team",
    timestamp: new Date("2024-12-14T16:30:00Z"),
    isRead: true,
    priority: "low",
    sender: {
      id: "admin",
      name: "System Admin",
    },
  },
  {
    id: "6",
    type: "chat",
    title: "Tin nhắn AI",
    message: "AI Assistant đã trả lời câu hỏi của bạn về 'Quy trình bán hàng'",
    timestamp: new Date("2024-12-14T15:15:00Z"),
    isRead: true,
    priority: "low",
    actionUrl: "/chat",
  },
]

export function NotificationCenter() {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [filter, setFilter] = useState<"all" | "unread" | "document" | "comment" | "share" | "system">("all")
  const [showSettings, setShowSettings] = useState(false)

  const unreadCount = notifications.filter((n) => !n.isRead).length

  const filteredNotifications = notifications.filter((notification) => {
    if (filter === "all") return true
    if (filter === "unread") return !notification.isRead
    return notification.type === filter
  })

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "document":
        return <FileText className="h-4 w-4 text-blue-500" />
      case "comment":
        return <MessageSquare className="h-4 w-4 text-green-500" />
      case "share":
        return <Users className="h-4 w-4 text-purple-500" />
      case "system":
        return <Settings className="h-4 w-4 text-orange-500" />
      case "user":
        return <Users className="h-4 w-4 text-indigo-500" />
      case "chat":
        return <MessageSquare className="h-4 w-4 text-teal-500" />
      default:
        return <Bell className="h-4 w-4 text-gray-500" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return "Vừa xong"
    if (minutes < 60) return `${minutes} phút trước`
    if (hours < 24) return `${hours} giờ trước`
    if (days < 7) return `${days} ngày trước`
    return date.toLocaleDateString("vi-VN")
  }

  return (
    <div className="flex h-full">
      {/* Main Notifications */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <h2 className="text-lg font-semibold">Thông báo ({unreadCount} chưa đọc)</h2>
              {unreadCount > 0 && (
                <Button variant="outline" size="sm" onClick={markAllAsRead}>
                  <Check className="mr-2 h-4 w-4" />
                  Đánh dấu tất cả đã đọc
                </Button>
              )}
            </div>

            <Button variant="outline" size="sm" onClick={() => setShowSettings(!showSettings)}>
              <Settings className="mr-2 h-4 w-4" />
              Cài đặt
            </Button>
          </div>

          {/* Filters */}
          <div className="flex gap-2 flex-wrap">
            {[
              { key: "all", label: "Tất cả" },
              { key: "unread", label: "Chưa đọc" },
              { key: "document", label: "Tài liệu" },
              { key: "comment", label: "Bình luận" },
              { key: "share", label: "Chia sẻ" },
              { key: "system", label: "Hệ thống" },
            ].map((filterOption) => (
              <Button
                key={filterOption.key}
                variant={filter === filterOption.key ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(filterOption.key as any)}
              >
                <Filter className="mr-2 h-3 w-3" />
                {filterOption.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto">
          {filteredNotifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-500">
              <BellOff className="h-12 w-12 mb-4" />
              <p>Không có thông báo nào</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 hover:bg-gray-50 transition-colors ${
                    !notification.isRead ? "bg-blue-50 border-l-4 border-l-blue-500" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">{getNotificationIcon(notification.type)}</div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3
                              className={`text-sm font-medium ${!notification.isRead ? "text-gray-900" : "text-gray-700"}`}
                            >
                              {notification.title}
                            </h3>
                            <Badge variant="secondary" className={`text-xs ${getPriorityColor(notification.priority)}`}>
                              {notification.priority === "high"
                                ? "Cao"
                                : notification.priority === "medium"
                                  ? "Trung bình"
                                  : "Thấp"}
                            </Badge>
                          </div>

                          <p className="text-sm text-gray-600 mb-2">{notification.message}</p>

                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span>{formatTime(notification.timestamp)}</span>
                            {notification.sender && <span>bởi {notification.sender.name}</span>}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 ml-4">
                          {!notification.isRead && (
                            <Button variant="ghost" size="sm" onClick={() => markAsRead(notification.id)}>
                              <Check className="h-4 w-4" />
                            </Button>
                          )}

                          <Button variant="ghost" size="sm" onClick={() => deleteNotification(notification.id)}>
                            <X className="h-4 w-4" />
                          </Button>

                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {notification.actionUrl && (
                        <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                          Xem chi tiết
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="w-80 border-l border-gray-200 bg-gray-50">
          <div className="p-4">
            <h3 className="text-lg font-semibold mb-4">Cài đặt thông báo</h3>

            <div className="space-y-6">
              {/* In-app Notifications */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Bell className="h-4 w-4" />
                    Thông báo trong ứng dụng
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { key: "documents", label: "Tài liệu mới" },
                    { key: "comments", label: "Bình luận mới" },
                    { key: "shares", label: "Chia sẻ tài liệu" },
                    { key: "system", label: "Cập nhật hệ thống" },
                  ].map((setting) => (
                    <div key={setting.key} className="flex items-center justify-between">
                      <span className="text-sm">{setting.label}</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Email Notifications */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Thông báo Email (Outlook)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Kích hoạt email</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Tóm tắt hàng ngày</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Thông báo khẩn cấp</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                </CardContent>
              </Card>

              {/* FPT Chat Integration */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    FPT Chat
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Kích hoạt FPT Chat</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="text-xs text-gray-500">
                    Nhận thông báo qua FPT Chat khi có tài liệu mới hoặc cập nhật quan trọng
                  </div>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Cấu hình FPT Chat
                  </Button>
                </CardContent>
              </Card>

              {/* Notification Schedule */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Lịch thông báo</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <label className="text-sm font-medium">Giờ làm việc</label>
                    <div className="flex gap-2 mt-1">
                      <input type="time" defaultValue="08:00" className="text-xs border rounded px-2 py-1" />
                      <span className="text-xs self-center">đến</span>
                      <input type="time" defaultValue="18:00" className="text-xs border rounded px-2 py-1" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Thông báo cuối tuần</span>
                    <input type="checkbox" className="rounded" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Button className="w-full mt-6">Lưu cài đặt</Button>
          </div>
        </div>
      )}
    </div>
  )
}
