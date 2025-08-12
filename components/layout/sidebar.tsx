"use client"

import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { FileText, Search, Settings, Users, BarChart3, MessageSquare, Bell, Shield, Upload } from "lucide-react"
import { useRouter, usePathname } from "next/navigation"

const navigationItems = [
  { name: "Thư viện tài liệu", href: "/dashboard", icon: FileText, permission: "documents:read" },
  { name: "Tìm kiếm", href: "/search", icon: Search, permission: "search:use" },
  { name: "Tải lên", href: "/upload", icon: Upload, permission: "documents:create" },
  { name: "Phân tích", href: "/analytics", icon: BarChart3, permission: "team:metrics" },
  { name: "Chatbot", href: "/chat", icon: MessageSquare, permission: "chatbot:use" },
  { name: "Thông báo", href: "/notifications", icon: Bell, permission: "notifications:receive" },
  { name: "Quản lý người dùng", href: "/admin/users", icon: Users, permission: "users:read" },
  { name: "Phân quyền", href: "/admin/permissions", icon: Shield, permission: "roles:read" },
  { name: "Cài đặt", href: "/admin/settings", icon: Settings, permission: "settings:read" },
]

export function Sidebar() {
  const { user, hasPermission } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  const visibleItems = navigationItems.filter((item) => hasPermission(item.permission))

  return (
    <div className="w-64 bg-white shadow-sm border-r border-gray-200">
      <div className="p-6">
        <h1 className="text-xl font-bold text-gray-900">Insight Hub</h1>
        <p className="text-sm text-gray-500 mt-1">{user?.role.replace("-", " ").toUpperCase()}</p>
      </div>

      <nav className="px-4 space-y-1">
        {visibleItems.map((item) => (
          <Button
            key={item.name}
            variant="ghost"
            className={cn(
              "w-full justify-start text-left font-normal",
              pathname === item.href
                ? "bg-blue-50 text-blue-700 border-r-2 border-blue-700"
                : "hover:bg-blue-50 hover:text-blue-700",
            )}
            onClick={() => router.push(item.href)}
          >
            <item.icon className="mr-3 h-4 w-4" />
            {item.name}
          </Button>
        ))}
      </nav>
    </div>
  )
}
