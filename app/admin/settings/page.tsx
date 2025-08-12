import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { SystemSettings } from "@/components/admin/system-settings"

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <SystemSettings />
    </DashboardLayout>
  )
}
