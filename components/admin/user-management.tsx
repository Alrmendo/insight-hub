"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Users, Plus, Search, MoreHorizontal, Edit, Trash2, Shield, UserCheck, UserX } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import { useToast } from "@/hooks/use-toast"
import type { User, UserRole } from "@/types/auth"

interface ExtendedUser extends User {
  status: "active" | "inactive" | "suspended"
  lastLogin?: string
  documentsCreated: number
  documentsAccessed: number
}

const mockUsers: ExtendedUser[] = [
  {
    id: "1",
    email: "admin@company.com",
    name: "Nguyễn Văn Admin",
    role: "system-admin",
    permissions: ["users:create", "users:read", "users:update", "users:delete"],
    createdAt: "2024-01-15T10:30:00Z",
    status: "active",
    lastLogin: "2024-12-15T14:30:00Z",
    documentsCreated: 25,
    documentsAccessed: 150,
    department: "IT",
  },
  {
    id: "2",
    email: "content@company.com",
    name: "Trần Thị Content",
    role: "content-manager",
    permissions: ["documents:create", "documents:read", "documents:update"],
    createdAt: "2024-02-20T09:15:00Z",
    status: "active",
    lastLogin: "2024-12-15T16:20:00Z",
    documentsCreated: 45,
    documentsAccessed: 89,
    department: "Content",
  },
  {
    id: "3",
    email: "sales.manager@company.com",
    name: "Lê Văn Manager",
    role: "sales-manager",
    permissions: ["documents:read", "team:read", "team:metrics"],
    createdAt: "2024-03-10T11:45:00Z",
    status: "active",
    lastLogin: "2024-12-14T18:10:00Z",
    documentsCreated: 12,
    documentsAccessed: 234,
    department: "Sales",
  },
  {
    id: "4",
    email: "sales.rep@company.com",
    name: "Phạm Thị Rep",
    role: "sales-rep",
    permissions: ["documents:read", "documents:download"],
    createdAt: "2024-04-05T14:20:00Z",
    status: "inactive",
    lastLogin: "2024-12-10T10:30:00Z",
    documentsCreated: 3,
    documentsAccessed: 67,
    department: "Sales",
  },
]

export function UserManagement() {
  const { user: currentUser } = useAuth()
  const { toast } = useToast()
  const [users, setUsers] = useState<ExtendedUser[]>(mockUsers)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRole, setSelectedRole] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [editingUser, setEditingUser] = useState<ExtendedUser | null>(null)

  // Form states
  const [newUserEmail, setNewUserEmail] = useState("")
  const [newUserName, setNewUserName] = useState("")
  const [newUserRole, setNewUserRole] = useState<UserRole>("sales-rep")
  const [newUserDepartment, setNewUserDepartment] = useState("")

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRole = selectedRole === "all" || user.role === selectedRole
    const matchesStatus = selectedStatus === "all" || user.status === selectedStatus
    return matchesSearch && matchesRole && matchesStatus
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getRoleLabel = (role: UserRole) => {
    const labels: Record<UserRole, string> = {
      "system-admin": "System Admin",
      "content-manager": "Content Manager",
      "sales-manager": "Sales Manager",
      "sales-rep": "Sales Rep",
      auditor: "Auditor",
      "external-guest": "External Guest",
    }
    return labels[role]
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "inactive":
        return "bg-gray-100 text-gray-800"
      case "suspended":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleCreateUser = () => {
    if (!newUserEmail || !newUserName) return

    const newUser: ExtendedUser = {
      id: Date.now().toString(),
      email: newUserEmail,
      name: newUserName,
      role: newUserRole,
      permissions: [], // Would be set based on role
      createdAt: new Date().toISOString(),
      status: "active",
      documentsCreated: 0,
      documentsAccessed: 0,
      department: newUserDepartment,
    }

    setUsers([newUser, ...users])
    setShowCreateDialog(false)
    setNewUserEmail("")
    setNewUserName("")
    setNewUserRole("sales-rep")
    setNewUserDepartment("")

    toast({
      title: "Tạo người dùng thành công",
      description: `Đã tạo tài khoản cho ${newUserName}`,
    })
  }

  const handleToggleStatus = (userId: string) => {
    setUsers(
      users.map((user) =>
        user.id === userId ? { ...user, status: user.status === "active" ? "inactive" : "active" } : user,
      ),
    )

    toast({
      title: "Cập nhật trạng thái",
      description: "Trạng thái người dùng đã được cập nhật",
    })
  }

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter((user) => user.id !== userId))
    toast({
      title: "Xóa người dùng",
      description: "Người dùng đã được xóa khỏi hệ thống",
    })
  }

  const userStats = {
    total: users.length,
    active: users.filter((u) => u.status === "active").length,
    inactive: users.filter((u) => u.status === "inactive").length,
    suspended: users.filter((u) => u.status === "suspended").length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quản lý người dùng</h1>
          <p className="text-gray-600">Quản lý tài khoản và phân quyền người dùng</p>
        </div>

        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Thêm người dùng
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Tạo người dùng mới</DialogTitle>
              <DialogDescription>Thêm người dùng mới vào hệ thống</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="user@company.com"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Họ tên</Label>
                <Input
                  placeholder="Nguyễn Văn A"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Vai trò</Label>
                <Select value={newUserRole} onValueChange={(value: UserRole) => setNewUserRole(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sales-rep">Sales Rep</SelectItem>
                    <SelectItem value="sales-manager">Sales Manager</SelectItem>
                    <SelectItem value="content-manager">Content Manager</SelectItem>
                    <SelectItem value="auditor">Auditor</SelectItem>
                    <SelectItem value="external-guest">External Guest</SelectItem>
                    {currentUser?.role === "system-admin" && <SelectItem value="system-admin">System Admin</SelectItem>}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Phòng ban</Label>
                <Input
                  placeholder="Sales, Marketing, IT..."
                  value={newUserDepartment}
                  onChange={(e) => setNewUserDepartment(e.target.value)}
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button onClick={handleCreateUser} disabled={!newUserEmail || !newUserName}>
                  Tạo người dùng
                </Button>
                <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                  Hủy
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">{userStats.total}</p>
                <p className="text-sm text-gray-500">Tổng người dùng</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-green-600">{userStats.active}</p>
                <p className="text-sm text-gray-500">Đang hoạt động</p>
              </div>
              <UserCheck className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-gray-600">{userStats.inactive}</p>
                <p className="text-sm text-gray-500">Không hoạt động</p>
              </div>
              <UserX className="h-8 w-8 text-gray-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-red-600">{userStats.suspended}</p>
                <p className="text-sm text-gray-500">Bị tạm khóa</p>
              </div>
              <Shield className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Tìm kiếm theo tên hoặc email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Lọc theo vai trò" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả vai trò</SelectItem>
                <SelectItem value="system-admin">System Admin</SelectItem>
                <SelectItem value="content-manager">Content Manager</SelectItem>
                <SelectItem value="sales-manager">Sales Manager</SelectItem>
                <SelectItem value="sales-rep">Sales Rep</SelectItem>
                <SelectItem value="auditor">Auditor</SelectItem>
                <SelectItem value="external-guest">External Guest</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Lọc theo trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả trạng thái</SelectItem>
                <SelectItem value="active">Đang hoạt động</SelectItem>
                <SelectItem value="inactive">Không hoạt động</SelectItem>
                <SelectItem value="suspended">Bị tạm khóa</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>Danh sách người dùng ({filteredUsers.length})</CardTitle>
          <CardDescription>Quản lý thông tin và quyền hạn của người dùng</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Người dùng</TableHead>
                <TableHead>Vai trò</TableHead>
                <TableHead>Phòng ban</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead>Hoạt động</TableHead>
                <TableHead>Đăng nhập cuối</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <Badge variant="outline">{getRoleLabel(user.role)}</Badge>
                  </TableCell>

                  <TableCell>
                    <span className="text-sm">{user.department || "—"}</span>
                  </TableCell>

                  <TableCell>
                    <Badge className={getStatusColor(user.status)}>
                      {user.status === "active"
                        ? "Hoạt động"
                        : user.status === "inactive"
                          ? "Không hoạt động"
                          : "Tạm khóa"}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <div className="text-sm">
                      <p>{user.documentsCreated} tạo</p>
                      <p className="text-gray-500">{user.documentsAccessed} truy cập</p>
                    </div>
                  </TableCell>

                  <TableCell>
                    <span className="text-sm text-gray-500">
                      {user.lastLogin ? formatDate(user.lastLogin) : "Chưa đăng nhập"}
                    </span>
                  </TableCell>

                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setEditingUser(user)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Chỉnh sửa
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleToggleStatus(user.id)}>
                          {user.status === "active" ? (
                            <>
                              <UserX className="mr-2 h-4 w-4" />
                              Vô hiệu hóa
                            </>
                          ) : (
                            <>
                              <UserCheck className="mr-2 h-4 w-4" />
                              Kích hoạt
                            </>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleDeleteUser(user.id)} className="text-red-600">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Xóa
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
