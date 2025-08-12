import { NotificationCenter } from "@/components/notifications/notification-center"

export default function NotificationsPage() {
  return (
    <div className="flex-1 flex flex-col h-full">
      <div className="border-b border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900">Thông báo</h1>
        <p className="text-gray-600 mt-1">Quản lý và theo dõi các thông báo từ hệ thống</p>
      </div>

      <div className="flex-1 overflow-hidden">
        <NotificationCenter />
      </div>
    </div>
  )
}
