"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Share, Link, Mail, Copy, Eye, Download, CalendarIcon, Users, Lock, Globe } from "lucide-react"
import { format } from "date-fns"
import { vi } from "date-fns/locale"
import { useToast } from "@/hooks/use-toast"
import type { Document } from "@/types/documents"

interface DocumentShareProps {
  document: Document
}

interface ShareLink {
  id: string
  name: string
  url: string
  type: "internal" | "external"
  permissions: string[]
  expiresAt?: Date
  password?: string
  accessCount: number
  createdAt: Date
}

export function DocumentShare({ document }: DocumentShareProps) {
  const { toast } = useToast()
  const [shareLinks, setShareLinks] = useState<ShareLink[]>([
    {
      id: "1",
      name: "Link nội bộ - Team Sales",
      url: "https://insight-hub.company.com/share/abc123",
      type: "internal",
      permissions: ["view", "download"],
      accessCount: 12,
      createdAt: new Date("2024-12-15T10:00:00Z"),
    },
    {
      id: "2",
      name: "Link khách hàng - ABC Corp",
      url: "https://insight-hub.company.com/public/xyz789",
      type: "external",
      permissions: ["view"],
      expiresAt: new Date("2024-12-31T23:59:59Z"),
      password: "abc123",
      accessCount: 3,
      createdAt: new Date("2024-12-14T14:30:00Z"),
    },
  ])

  const [newLinkName, setNewLinkName] = useState("")
  const [newLinkType, setNewLinkType] = useState<"internal" | "external">("internal")
  const [newLinkPermissions, setNewLinkPermissions] = useState<string[]>(["view"])
  const [newLinkExpiry, setNewLinkExpiry] = useState<Date>()
  const [newLinkPassword, setNewLinkPassword] = useState("")
  const [requirePassword, setRequirePassword] = useState(false)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Đã sao chép",
      description: "Link đã được sao chép vào clipboard",
    })
  }

  const createShareLink = () => {
    if (!newLinkName.trim()) return

    const newLink: ShareLink = {
      id: Date.now().toString(),
      name: newLinkName,
      url: `https://insight-hub.company.com/${newLinkType === "internal" ? "share" : "public"}/${Math.random()
        .toString(36)
        .substr(2, 9)}`,
      type: newLinkType,
      permissions: newLinkPermissions,
      expiresAt: newLinkExpiry,
      password: requirePassword ? newLinkPassword : undefined,
      accessCount: 0,
      createdAt: new Date(),
    }

    setShareLinks([newLink, ...shareLinks])
    setNewLinkName("")
    setNewLinkPermissions(["view"])
    setNewLinkExpiry(undefined)
    setNewLinkPassword("")
    setRequirePassword(false)

    toast({
      title: "Tạo link thành công",
      description: "Link chia sẻ đã được tạo",
    })
  }

  const deleteShareLink = (id: string) => {
    setShareLinks(shareLinks.filter((link) => link.id !== id))
    toast({
      title: "Đã xóa link",
      description: "Link chia sẻ đã được xóa",
    })
  }

  const togglePermission = (permission: string) => {
    if (newLinkPermissions.includes(permission)) {
      setNewLinkPermissions(newLinkPermissions.filter((p) => p !== permission))
    } else {
      setNewLinkPermissions([...newLinkPermissions, permission])
    }
  }

  return (
    <div className="space-y-6">
      {/* Share Options */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="pt-6 text-center">
            <Link className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <h3 className="font-medium mb-1">Tạo link chia sẻ</h3>
            <p className="text-sm text-gray-500">Tạo link để chia sẻ tài liệu</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="pt-6 text-center">
            <Mail className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <h3 className="font-medium mb-1">Gửi email</h3>
            <p className="text-sm text-gray-500">Gửi tài liệu qua email</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="pt-6 text-center">
            <Users className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <h3 className="font-medium mb-1">Chia sẻ nội bộ</h3>
            <p className="text-sm text-gray-500">Chia sẻ với team</p>
          </CardContent>
        </Card>
      </div>

      {/* Create New Share Link */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Share className="h-5 w-5" />
            Tạo link chia sẻ mới
          </CardTitle>
          <CardDescription>Tạo link để chia sẻ tài liệu với người khác</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Tên link</Label>
              <Input
                placeholder="VD: Link cho khách hàng ABC"
                value={newLinkName}
                onChange={(e) => setNewLinkName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Loại link</Label>
              <Select value={newLinkType} onValueChange={(value: "internal" | "external") => setNewLinkType(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="internal">
                    <div className="flex items-center gap-2">
                      <Lock className="h-4 w-4" />
                      Nội bộ (yêu cầu đăng nhập)
                    </div>
                  </SelectItem>
                  <SelectItem value="external">
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4" />
                      Công khai (không cần đăng nhập)
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Permissions */}
          <div className="space-y-2">
            <Label>Quyền truy cập</Label>
            <div className="flex gap-2">
              <Button
                variant={newLinkPermissions.includes("view") ? "default" : "outline"}
                size="sm"
                onClick={() => togglePermission("view")}
              >
                <Eye className="h-4 w-4 mr-1" />
                Xem
              </Button>
              <Button
                variant={newLinkPermissions.includes("download") ? "default" : "outline"}
                size="sm"
                onClick={() => togglePermission("download")}
              >
                <Download className="h-4 w-4 mr-1" />
                Tải xuống
              </Button>
            </div>
          </div>

          {/* Expiry Date */}
          <div className="space-y-2">
            <Label>Ngày hết hạn (tùy chọn)</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="justify-start text-left font-normal bg-transparent">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {newLinkExpiry ? format(newLinkExpiry, "dd/MM/yyyy", { locale: vi }) : "Chọn ngày hết hạn"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar mode="single" selected={newLinkExpiry} onSelect={setNewLinkExpiry} initialFocus />
              </PopoverContent>
            </Popover>
          </div>

          {/* Password Protection */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Bảo vệ bằng mật khẩu</Label>
              <Switch checked={requirePassword} onCheckedChange={setRequirePassword} />
            </div>
            {requirePassword && (
              <Input
                type="password"
                placeholder="Nhập mật khẩu"
                value={newLinkPassword}
                onChange={(e) => setNewLinkPassword(e.target.value)}
              />
            )}
          </div>

          <Button onClick={createShareLink} disabled={!newLinkName.trim()}>
            Tạo link chia sẻ
          </Button>
        </CardContent>
      </Card>

      {/* Existing Share Links */}
      <Card>
        <CardHeader>
          <CardTitle>Link chia sẻ hiện có</CardTitle>
          <CardDescription>{shareLinks.length} link đang hoạt động</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {shareLinks.map((link) => (
              <div key={link.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium">{link.name}</h4>
                      <Badge variant={link.type === "internal" ? "default" : "secondary"}>
                        {link.type === "internal" ? "Nội bộ" : "Công khai"}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-500 truncate">{link.url}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => copyToClipboard(link.url)}>
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => deleteShareLink(link.id)}>
                      Xóa
                    </Button>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>{link.accessCount} lượt truy cập</span>
                  <span>•</span>
                  <span>Tạo {format(link.createdAt, "dd/MM/yyyy", { locale: vi })}</span>
                  {link.expiresAt && (
                    <>
                      <span>•</span>
                      <span>Hết hạn {format(link.expiresAt, "dd/MM/yyyy", { locale: vi })}</span>
                    </>
                  )}
                  {link.password && (
                    <>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Lock className="h-3 w-3" />
                        Có mật khẩu
                      </span>
                    </>
                  )}
                </div>

                <div className="flex gap-1 mt-2">
                  {link.permissions.map((permission) => (
                    <Badge key={permission} variant="outline" className="text-xs">
                      {permission === "view" ? "Xem" : "Tải xuống"}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
