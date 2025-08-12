export type UserRole = "system-admin" | "content-manager" | "sales-manager" | "sales-rep" | "auditor" | "external-guest"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  permissions: string[]
  createdAt: string
  avatar?: string
  department?: string
}

export interface AuthContextType {
  user: User | null
  login: (email: string, password: string, role: UserRole) => Promise<void>
  logout: () => void
  hasPermission: (permission: string) => boolean
  canAccess: (resource: string, action: string) => boolean
  isLoading: boolean
}
