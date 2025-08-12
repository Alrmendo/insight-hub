"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Bell } from "lucide-react"

interface NotificationBadgeProps {
  className?: string
}

export function NotificationBadge({ className }: NotificationBadgeProps) {
  const [unreadCount, setUnreadCount] = useState(3)

  // In real app, this would fetch from API or use WebSocket
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time updates
      setUnreadCount((prev) => Math.max(0, prev + Math.floor(Math.random() * 3) - 1))
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  if (unreadCount === 0) {
    return <Bell className={className} />
  }

  return (
    <div className="relative">
      <Bell className={className} />
      <Badge
        variant="destructive"
        className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
      >
        {unreadCount > 99 ? "99+" : unreadCount}
      </Badge>
    </div>
  )
}
