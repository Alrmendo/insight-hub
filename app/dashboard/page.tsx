import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { DocumentLibrary } from "@/components/documents/document-library"

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <DocumentLibrary />
    </DashboardLayout>
  )
}
