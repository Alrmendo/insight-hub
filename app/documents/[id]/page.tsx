import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { DocumentDetail } from "@/components/documents/document-detail"

interface DocumentPageProps {
  params: {
    id: string
  }
}

export default function DocumentPage({ params }: DocumentPageProps) {
  return (
    <DashboardLayout>
      <DocumentDetail documentId={params.id} />
    </DashboardLayout>
  )
}
