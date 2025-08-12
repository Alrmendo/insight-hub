"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { LoginForm } from "@/components/auth/login-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"

export default function HomePage() {
  const { user, login } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user) {
      router.push("/dashboard")
    }
  }, [user, router])

  const handleDemoLogin = async () => {
    await login("demo@insighthub.com", "demo123", "system-admin")
  }

  if (user) {
    return null // Will redirect to dashboard
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Insight Hub</h1>
          <p className="text-gray-600">Sales Document Management System</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Đăng nhập</CardTitle>
            <CardDescription>Truy cập vào hệ thống quản lý tài liệu bán hàng</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <LoginForm />

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-muted-foreground">Hoặc</span>
              </div>
            </div>

            <Button onClick={handleDemoLogin} variant="outline" className="w-full bg-transparent">
              🚀 Xem Demo (System Admin)
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              Chế độ demo cho phép bạn khám phá toàn bộ tính năng của hệ thống
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
