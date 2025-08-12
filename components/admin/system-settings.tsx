"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Save, Database, Mail, MessageSquare, Shield, Clock } from "lucide-react"

interface SystemConfig {
  siteName: string
  siteDescription: string
  maxFileSize: number
  allowedFileTypes: string[]
  retentionDays: number
  backupEnabled: boolean
  maintenanceMode: boolean
  emailNotifications: boolean
  chatNotifications: boolean
  auditLogRetention: number
}

const defaultConfig: SystemConfig = {
  siteName: "Insight Hub",
  siteDescription: "Sales Document Management System",
  maxFileSize: 200,
  allowedFileTypes: ["pdf", "docx", "pptx", "html", "txt"],
  retentionDays: 365,
  backupEnabled: true,
  maintenanceMode: false,
  emailNotifications: true,
  chatNotifications: true,
  auditLogRetention: 90,
}

export function SystemSettings() {
  const [config, setConfig] = useState<SystemConfig>(defaultConfig)
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
    // Show success message
    console.log("Settings saved:", config)
  }

  const updateConfig = (key: keyof SystemConfig, value: any) => {
    setConfig((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cài đặt hệ thống</h1>
          <p className="text-gray-600">Quản lý cấu hình và tham số hệ thống</p>
        </div>

        <Button onClick={handleSave} disabled={isSaving}>
          <Save className="mr-2 h-4 w-4" />
          {isSaving ? "Đang lưu..." : "Lưu cài đặt"}
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Cài đặt chung
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="siteName">Tên hệ thống</Label>
              <Input id="siteName" value={config.siteName} onChange={(e) => updateConfig("siteName", e.target.value)} />
            </div>

            <div>
              <Label htmlFor="siteDescription">Mô tả</Label>
              <Textarea
                id="siteDescription"
                value={config.siteDescription}
                onChange={(e) => updateConfig("siteDescription", e.target.value)}
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="maxFileSize">Kích thước file tối đa (MB)</Label>
              <Input
                id="maxFileSize"
                type="number"
                value={config.maxFileSize}
                onChange={(e) => updateConfig("maxFileSize", Number.parseInt(e.target.value))}
              />
            </div>

            <div>
              <Label htmlFor="allowedTypes">Định dạng file cho phép</Label>
              <Input
                id="allowedTypes"
                value={config.allowedFileTypes.join(", ")}
                onChange={(e) => updateConfig("allowedFileTypes", e.target.value.split(", "))}
                placeholder="pdf, docx, pptx, html"
              />
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Bảo mật
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Chế độ bảo trì</Label>
                <p className="text-sm text-gray-500">Tạm thời khóa truy cập hệ thống</p>
              </div>
              <Switch
                checked={config.maintenanceMode}
                onCheckedChange={(checked) => updateConfig("maintenanceMode", checked)}
              />
            </div>

            <div>
              <Label htmlFor="retentionDays">Thời gian lưu trữ tài liệu (ngày)</Label>
              <Input
                id="retentionDays"
                type="number"
                value={config.retentionDays}
                onChange={(e) => updateConfig("retentionDays", Number.parseInt(e.target.value))}
              />
            </div>

            <div>
              <Label htmlFor="auditRetention">Thời gian lưu audit log (ngày)</Label>
              <Input
                id="auditRetention"
                type="number"
                value={config.auditLogRetention}
                onChange={(e) => updateConfig("auditLogRetention", Number.parseInt(e.target.value))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Sao lưu tự động</Label>
                <p className="text-sm text-gray-500">Sao lưu dữ liệu hàng ngày</p>
              </div>
              <Switch
                checked={config.backupEnabled}
                onCheckedChange={(checked) => updateConfig("backupEnabled", checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Thông báo Email
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Kích hoạt email</Label>
                <p className="text-sm text-gray-500">Gửi thông báo qua email</p>
              </div>
              <Switch
                checked={config.emailNotifications}
                onCheckedChange={(checked) => updateConfig("emailNotifications", checked)}
              />
            </div>

            <div>
              <Label htmlFor="smtpServer">SMTP Server</Label>
              <Input id="smtpServer" placeholder="smtp.outlook.com" />
            </div>

            <div>
              <Label htmlFor="smtpPort">SMTP Port</Label>
              <Input id="smtpPort" type="number" placeholder="587" />
            </div>

            <div>
              <Label htmlFor="emailFrom">Email gửi</Label>
              <Input id="emailFrom" type="email" placeholder="noreply@company.com" />
            </div>
          </CardContent>
        </Card>

        {/* Chat Integration */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              FPT Chat
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Kích hoạt FPT Chat</Label>
                <p className="text-sm text-gray-500">Gửi thông báo qua FPT Chat</p>
              </div>
              <Switch
                checked={config.chatNotifications}
                onCheckedChange={(checked) => updateConfig("chatNotifications", checked)}
              />
            </div>

            <div>
              <Label htmlFor="chatApiKey">API Key</Label>
              <Input id="chatApiKey" type="password" placeholder="Nhập FPT Chat API Key" />
            </div>

            <div>
              <Label htmlFor="chatBaseUrl">Base URL</Label>
              <Input id="chatBaseUrl" placeholder="https://api.fptchat.com" />
            </div>

            <div>
              <Label htmlFor="chatChannelId">Channel ID</Label>
              <Input id="chatChannelId" placeholder="Nhập Channel ID" />
            </div>

            <Button variant="outline" size="sm" className="w-full bg-transparent">
              Kiểm tra kết nối
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* System Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Trạng thái hệ thống
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">99.9%</div>
              <div className="text-sm text-gray-500">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">1,234</div>
              <div className="text-sm text-gray-500">Tài liệu</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">56</div>
              <div className="text-sm text-gray-500">Người dùng</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">2.1 GB</div>
              <div className="text-sm text-gray-500">Dung lượng</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
