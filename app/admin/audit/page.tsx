import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { AuditLogs } from "@/components/admin/audit-logs"

export default function AuditPage() {
  return (
    <DashboardLayout>
      <AuditLogs />
    </DashboardLayout>
  )
}
