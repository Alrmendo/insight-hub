"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Shield, Plus, Settings, Users, FileText, Folder, Lock, Unlock } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Permission {
  id: string
  name: string
  description: string
  category: "documents" | "users" | "system" | "audit"
}

interface RolePermission {
  roleId: string
  roleName: string
  permissions: string[]
}

interface FolderPermission {
  folderId: string
  folderName: string
  folderPath: string
  permissions: {
    userId?: string
    roleId?: string
    userName?: string
    roleName?: string
    canRead: boolean
    canWrite: boolean
    canDelete: boolean
    canShare: boolean
  }[]
}

const allPermissions: Permission[] = [
  // Document permissions
  { id: "documents:create", name: "Tạo tài liệu", description: "Tạo tài liệu mới", category: "documents" },
  { id: "documents:read", name: "Xem tài liệu", description: "Xem và đọc tài liệu", category: "documents" },
  { id: "documents:update", name: "Sửa tài liệu", description: "Chỉnh sửa tài liệu", category: "documents" },
  { id: "documents:delete", name: "Xóa tài liệu", description: "Xóa tài liệu", category: "documents" },
  { id: "documents:publish", name: "Xuất bản", description: "Xuất bản tài liệu", category: "documents" },
  { id: "documents:share", name: "Chia sẻ", description: "Chia sẻ tài liệu", category: "documents" },
  { id: "documents:download", name: "Tải xuống", description: "Tải xuống tài liệu", category: "documents" },
  { id: "documents:comment", name: "Bình luận", description: "Thêm bình luận", category: "documents" },

  // User permissions
  { id: "users:create", name: "Tạo người dùng", description: "Tạo tài khoản mới", category: "users" },
  { id: "users:read", name: "Xem người dùng", description: "Xem danh sách người dùng", category: "users" },
  { id: "users:update", name: "Sửa người dùng", description: "Chỉnh sửa thông tin người dùng", category: "users" },
  { id: "users:delete", name: "Xóa người dùng", description: "Xóa tài khoản người dùng", category: "users" },

  // System permissions
  { id: "system:settings", name: "Cài đặt hệ thống", description: "Quản lý cài đặt", category: "system" },
  { id: "system:integrations", name: "Tích hợp", description: "Quản lý tích hợp", category: "system" },
  { id: "system:backup", name: "Sao lưu", description: "Sao lưu dữ liệu", category: "system" },

  // Audit permissions
  { id: "audit:read", name: "Xem audit log", description: "Xem nhật ký hệ thống", category: "audit" },
  { id: "audit:export", name: "Xuất audit log", description: "Xuất báo cáo audit", category: "audit" },
]

const mockRolePermissions: RolePermission[] = [
  {
    roleId: "system-admin",
    roleName: "System Admin",
    permissions: allPermissions.map((p) => p.id),
  },
  {
    roleId: "content-manager",
    roleName: "Content Manager",
    permissions: [
      "documents:create",
      "documents:read",
      "documents:update",
      "documents:delete",
      "documents:publish",
      "documents:share",
    ],
  },
  {
    roleId: "sales-manager",
    roleName: "Sales Manager",
    permissions: ["documents:read", "documents:share", "documents:comment", "documents:download"],
  },
  {
    roleId: "sales-rep",
    roleName: "Sales Rep",
    permissions: ["documents:read", "documents:comment", "documents:download"],
  },
]

const mockFolderPermissions: FolderPermission[] = [
  {
    folderId: "1",
    folderName: "Bảng giá",
    folderPath: "/documents/pricing",
    permissions: [
      {
        roleId: "sales-manager",
        roleName: "Sales Manager",
        canRead: true,
        canWrite: false,
        canDelete: false,
        canShare: true,
      },
      {
        roleId: "content-manager",
        roleName: "Content Manager",
        canRead: true,
        canWrite: true,
        canDelete: true,
        canShare: true,
      },
    ],
  },
  {
    folderId: "2",
    folderName: "Hướng dẫn nội bộ",
    folderPath: "/documents/internal-guides",
    permissions: [
      {
        userId: "1",
        userName: "Nguyễn Văn A",
        canRead: true,
        canWrite: true,
        canDelete: false,
        canShare: false,
      },
    ],
  },
]

export function PermissionsManagement() {
  const { toast } = useToast()
  const [rolePermissions, setRolePermissions] = useState<RolePermission[]>(mockRolePermissions)
  const [folderPermissions, setFolderPermissions] = useState<FolderPermission[]>(mockFolderPermissions)
  const [showCreateRoleDialog, setShowCreateRoleDialog] = useState(false)
  const [newRoleName, setNewRoleName] = useState("")
  const [newRolePermissions, setNewRolePermissions] = useState<string[]>([])

  const toggleRolePermission = (roleId: string, permissionId: string) => {
    setRolePermissions(
      rolePermissions.map((role) => {
        if (role.roleId === roleId) {
          const hasPermission = role.permissions.includes(permissionId)
          return {
            ...role,
            permissions: hasPermission
              ? role.permissions.filter((p) => p !== permissionId)
              : [...role.permissions, permissionId],
          }
        }
        return role
      }),
    )

    toast({
      title: "Cập nhật quyền",
      description: "Quyền hạn đã được cập nhật",
    })
  }

  const toggleFolderPermission = (folderId: string, permissionIndex: number, permissionType: string) => {
    setFolderPermissions(
      folderPermissions.map((folder) => {
        if (folder.folderId === folderId) {
          const updatedPermissions = [...folder.permissions]
          updatedPermissions[permissionIndex] = {
            ...updatedPermissions[permissionIndex],
            [permissionType]:
              !updatedPermissions[permissionIndex][
                permissionType as keyof (typeof updatedPermissions)[permissionIndex]
              ],
          }
          return { ...folder, permissions: updatedPermissions }
        }
        return folder
      }),
    )

    toast({
      title: "Cập nhật quyền thư mục",
      description: "Quyền truy cập thư mục đã được cập nhật",
    })
  }

  const createCustomRole = () => {
    if (!newRoleName.trim()) return

    const newRole: RolePermission = {
      roleId: newRoleName.toLowerCase().replace(/\s+/g, "-"),
      roleName: newRoleName,
      permissions: newRolePermissions,
    }

    setRolePermissions([...rolePermissions, newRole])
    setShowCreateRoleDialog(false)
    setNewRoleName("")
    setNewRolePermissions([])

    toast({
      title: "Tạo vai trò thành công",
      description: `Vai trò "${newRoleName}" đã được tạo`,
    })
  }

  const getPermissionsByCategory = (category: string) => {
    return allPermissions.filter((p) => p.category === category)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quản lý phân quyền</h1>
          <p className="text-gray-600">Cấu hình quyền hạn cho vai trò và thư mục</p>
        </div>

        <Dialog open={showCreateRoleDialog} onOpenChange={setShowCreateRoleDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Tạo vai trò
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Tạo vai trò mới</DialogTitle>
              <DialogDescription>Tạo vai trò tùy chỉnh với quyền hạn riêng</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Tên vai trò</Label>
                <Input
                  placeholder="VD: Marketing Manager"
                  value={newRoleName}
                  onChange={(e) => setNewRoleName(e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <Label>Quyền hạn</Label>
                <div className="grid gap-4">
                  {["documents", "users", "system", "audit"].map((category) => (
                    <div key={category} className="space-y-2">
                      <h4 className="font-medium capitalize">{category}</h4>
                      <div className="grid gap-2">
                        {getPermissionsByCategory(category).map((permission) => (
                          <div key={permission.id} className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium">{permission.name}</p>
                              <p className="text-xs text-gray-500">{permission.description}</p>
                            </div>
                            <Switch
                              checked={newRolePermissions.includes(permission.id)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setNewRolePermissions([...newRolePermissions, permission.id])
                                } else {
                                  setNewRolePermissions(newRolePermissions.filter((p) => p !== permission.id))
                                }
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={createCustomRole} disabled={!newRoleName.trim()}>
                  Tạo vai trò
                </Button>
                <Button variant="outline" onClick={() => setShowCreateRoleDialog(false)}>
                  Hủy
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="roles" className="space-y-4">
        <TabsList>
          <TabsTrigger value="roles">Quyền theo vai trò</TabsTrigger>
          <TabsTrigger value="folders">Quyền thư mục</TabsTrigger>
          <TabsTrigger value="matrix">Ma trận quyền</TabsTrigger>
        </TabsList>

        {/* Role Permissions */}
        <TabsContent value="roles" className="space-y-4">
          {rolePermissions.map((role) => (
            <Card key={role.roleId}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      {role.roleName}
                    </CardTitle>
                    <CardDescription>{role.permissions.length} quyền được cấp</CardDescription>
                  </div>
                  <Badge variant="outline">{role.roleId}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6">
                  {["documents", "users", "system", "audit"].map((category) => {
                    const categoryPermissions = getPermissionsByCategory(category)
                    if (categoryPermissions.length === 0) return null

                    return (
                      <div key={category} className="space-y-3">
                        <h4 className="font-medium flex items-center gap-2">
                          {category === "documents" && <FileText className="h-4 w-4" />}
                          {category === "users" && <Users className="h-4 w-4" />}
                          {category === "system" && <Settings className="h-4 w-4" />}
                          {category === "audit" && <Shield className="h-4 w-4" />}
                          {category.charAt(0).toUpperCase() + category.slice(1)}
                        </h4>
                        <div className="grid gap-2 pl-6">
                          {categoryPermissions.map((permission) => (
                            <div key={permission.id} className="flex items-center justify-between">
                              <div>
                                <p className="text-sm font-medium">{permission.name}</p>
                                <p className="text-xs text-gray-500">{permission.description}</p>
                              </div>
                              <Switch
                                checked={role.permissions.includes(permission.id)}
                                onCheckedChange={() => toggleRolePermission(role.roleId, permission.id)}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Folder Permissions */}
        <TabsContent value="folders" className="space-y-4">
          {folderPermissions.map((folder) => (
            <Card key={folder.folderId}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Folder className="h-5 w-5" />
                  {folder.folderName}
                </CardTitle>
                <CardDescription>{folder.folderPath}</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Người dùng/Vai trò</TableHead>
                      <TableHead>Đọc</TableHead>
                      <TableHead>Ghi</TableHead>
                      <TableHead>Xóa</TableHead>
                      <TableHead>Chia sẻ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {folder.permissions.map((permission, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {permission.userId ? <Users className="h-4 w-4" /> : <Shield className="h-4 w-4" />}
                            <span>{permission.userName || permission.roleName}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Switch
                            checked={permission.canRead}
                            onCheckedChange={() => toggleFolderPermission(folder.folderId, index, "canRead")}
                          />
                        </TableCell>
                        <TableCell>
                          <Switch
                            checked={permission.canWrite}
                            onCheckedChange={() => toggleFolderPermission(folder.folderId, index, "canWrite")}
                          />
                        </TableCell>
                        <TableCell>
                          <Switch
                            checked={permission.canDelete}
                            onCheckedChange={() => toggleFolderPermission(folder.folderId, index, "canDelete")}
                          />
                        </TableCell>
                        <TableCell>
                          <Switch
                            checked={permission.canShare}
                            onCheckedChange={() => toggleFolderPermission(folder.folderId, index, "canShare")}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Permission Matrix */}
        <TabsContent value="matrix" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Ma trận quyền hạn</CardTitle>
              <CardDescription>Tổng quan quyền hạn của tất cả vai trò</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[200px]">Quyền hạn</TableHead>
                      {rolePermissions.map((role) => (
                        <TableHead key={role.roleId} className="text-center">
                          {role.roleName}
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {allPermissions.map((permission) => (
                      <TableRow key={permission.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{permission.name}</p>
                            <p className="text-xs text-gray-500">{permission.description}</p>
                          </div>
                        </TableCell>
                        {rolePermissions.map((role) => (
                          <TableCell key={role.roleId} className="text-center">
                            {role.permissions.includes(permission.id) ? (
                              <Unlock className="h-4 w-4 text-green-500 mx-auto" />
                            ) : (
                              <Lock className="h-4 w-4 text-gray-300 mx-auto" />
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
