"use client"

import { useAuth } from "@/hooks/use-auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Users, MessageSquare, TrendingUp } from "lucide-react"

export function DashboardOverview() {
  const { user, canAccess } = useAuth()

  const stats = [
    {
      title: "Tổng tài liệu",
      value: "1,234",
      description: "+12% so với tháng trước",
      icon: FileText,
      show: canAccess("documents", "read"),
    },
    {
      title: "Người dùng hoạt động",
      value: "89",
      description: "+5% so với tuần trước",
      icon: Users,
      show: canAccess("team", "read"),
    },
    {
      title: "Câu hỏi chatbot",
      value: "456",
      description: "+23% so với tháng trước",
      icon: MessageSquare,
      show: canAccess("team", "metrics"),
    },
    {
      title: "Lượt tải xuống",
      value: "2,345",
      description: "+8% so với tháng trước",
      icon: TrendingUp,
      show: canAccess("team", "metrics"),
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Tổng quan</h1>
        <p className="text-gray-600">Chào mừng trở lại, {user?.name}. Đây là tổng quan về hệ thống của bạn.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats
          .filter((stat) => stat.show)
          .map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Tài liệu gần đây</CardTitle>
            <CardDescription>Các tài liệu được cập nhật gần đây nhất</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: "Bảng giá sản phẩm Q4 2024", time: "2 giờ trước", author: "Nguyễn Văn A" },
                { name: "Hướng dẫn bán hàng mới", time: "5 giờ trước", author: "Trần Thị B" },
                { name: "Chính sách khuyến mãi", time: "1 ngày trước", author: "Lê Văn C" },
              ].map((doc, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <FileText className="h-4 w-4 text-blue-500" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{doc.name}</p>
                    <p className="text-xs text-gray-500">
                      {doc.author} • {doc.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Hoạt động hệ thống</CardTitle>
            <CardDescription>Các hoạt động quan trọng trong hệ thống</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { action: "Tài liệu mới được tải lên", time: "10 phút trước", type: "upload" },
                { action: "Người dùng mới đăng ký", time: "1 giờ trước", type: "user" },
                { action: "Cập nhật quyền truy cập", time: "3 giờ trước", type: "permission" },
              ].map((activity, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
