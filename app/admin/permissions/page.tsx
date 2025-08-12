import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { PermissionsManagement } from "@/components/admin/permissions-management"

export default function PermissionsPage() {
  return (
    <DashboardLayout>
      <PermissionsManagement />
    </DashboardLayout>
  )
}
