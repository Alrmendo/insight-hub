"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/hooks/use-auth"
import type { UserRole } from "@/types/auth"

const demoAccounts = {
  "system-admin": { email: "admin@company.com", password: "admin123", name: "System Admin" },
  "content-manager": { email: "content@company.com", password: "content123", name: "Content Manager" },
  "sales-manager": { email: "salesmanager@company.com", password: "manager123", name: "Sales Manager" },
  "sales-rep": { email: "salesrep@company.com", password: "sales123", name: "Sales Rep" },
  auditor: { email: "auditor@company.com", password: "audit123", name: "Auditor" },
  "external-guest": { email: "guest@company.com", password: "guest123", name: "External Guest" },
}

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState<UserRole>("sales-rep")
  const { login, isLoading } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await login(email, password, role)
  }

  const fillDemoAccount = (selectedRole: UserRole) => {
    const account = demoAccounts[selectedRole]
    setEmail(account.email)
    setPassword(account.password)
    setRole(selectedRole)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label className="text-sm font-medium">Tài khoản Demo - Nhấn để điền tự động:</Label>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(demoAccounts).map(([roleKey, account]) => (
            <Button
              key={roleKey}
              type="button"
              variant="outline"
              size="sm"
              onClick={() => fillDemoAccount(roleKey as UserRole)}
              className="text-xs"
            >
              {account.name}
            </Button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your.email@company.com"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Mật khẩu</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="role">Vai trò (Demo)</Label>
          <Select value={role} onValueChange={(value: UserRole) => setRole(value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="system-admin">System Admin</SelectItem>
              <SelectItem value="content-manager">Content Manager</SelectItem>
              <SelectItem value="sales-manager">Sales Manager</SelectItem>
              <SelectItem value="sales-rep">Sales Rep</SelectItem>
              <SelectItem value="auditor">Auditor</SelectItem>
              <SelectItem value="external-guest">External Guest</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Đang đăng nhập..." : "Đăng nhập"}
        </Button>
      </form>
    </div>
  )
}
