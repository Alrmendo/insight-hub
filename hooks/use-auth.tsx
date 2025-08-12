"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { UserRole, User, AuthContextType } from "@/types/auth"

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const login = async (email: string, password: string, role: UserRole) => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const mockUser: User = {
      id: "1",
      email,
      name: email.split("@")[0],
      role,
      permissions: getPermissionsForRole(role),
      createdAt: new Date().toISOString(),
    }

    setUser(mockUser)
    localStorage.setItem("insight-hub-user", JSON.stringify(mockUser))
    setIsLoading(false)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("insight-hub-user")
  }

  const hasPermission = (permission: string): boolean => {
    return user?.permissions.includes(permission) || false
  }

  const canAccess = (resource: string, action: string): boolean => {
    const permission = `${resource}:${action}`
    return hasPermission(permission)
  }

  useEffect(() => {
    const savedUser = localStorage.getItem("insight-hub-user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        hasPermission,
        canAccess,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

function getPermissionsForRole(role: UserRole): string[] {
  const permissions: Record<UserRole, string[]> = {
    "system-admin": [
      "users:create",
      "users:read",
      "users:update",
      "users:delete",
      "documents:create",
      "documents:read",
      "documents:update",
      "documents:delete",
      "roles:create",
      "roles:read",
      "roles:update",
      "roles:delete",
      "settings:read",
      "settings:update",
      "audit:read",
      "audit:export",
      "integrations:manage",
    ],
    "content-manager": [
      "documents:create",
      "documents:read",
      "documents:update",
      "documents:delete",
      "documents:publish",
      "documents:version",
      "tags:create",
      "tags:update",
      "categories:manage",
    ],
    "sales-manager": [
      "documents:read",
      "documents:comment",
      "documents:share",
      "team:read",
      "team:metrics",
      "promotions:approve",
      "permissions:team",
    ],
    "sales-rep": [
      "documents:read",
      "documents:comment",
      "documents:download",
      "search:use",
      "chatbot:use",
      "notifications:receive",
    ],
    auditor: ["audit:read", "audit:export", "documents:read"],
    "external-guest": ["documents:read"],
  }

  return permissions[role] || []
}
