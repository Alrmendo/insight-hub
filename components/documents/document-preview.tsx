"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, ExternalLink, ZoomIn, ZoomOut, RotateCw } from "lucide-react"
import { useState } from "react"
import type { Document } from "@/types/documents"

interface DocumentPreviewProps {
  document: Document
}

export function DocumentPreview({ document }: DocumentPreviewProps) {
  const [zoom, setZoom] = useState(100)
  const [rotation, setRotation] = useState(0)

  const handleZoomIn = () => setZoom(Math.min(zoom + 25, 200))
  const handleZoomOut = () => setZoom(Math.max(zoom - 25, 50))
  const handleRotate = () => setRotation((rotation + 90) % 360)

  const getPreviewContent = () => {
    switch (document.fileType) {
      case "pdf":
        return (
          <div className="bg-gray-100 rounded-lg p-8 text-center min-h-[600px] flex items-center justify-center">
            <div className="space-y-4">
              <FileText className="h-16 w-16 text-gray-400 mx-auto" />
              <div>
                <h3 className="text-lg font-medium text-gray-900">PDF Preview</h3>
                <p className="text-gray-500">Xem trước tài liệu PDF</p>
              </div>
              <div className="bg-white p-6 rounded border shadow-sm max-w-md">
                <h4 className="font-semibold mb-2">{document.title}</h4>
                <p className="text-sm text-gray-600 mb-4">{document.description}</p>
                <div className="space-y-2 text-xs text-gray-500">
                  <p>• Bảng giá sản phẩm iPhone 15 series</p>
                  <p>• Chương trình khuyến mãi Black Friday</p>
                  <p>• Điều kiện và thời gian áp dụng</p>
                  <p>• Thông tin liên hệ và hỗ trợ</p>
                </div>
              </div>
            </div>
          </div>
        )

      case "docx":
        return (
          <div className="bg-white rounded-lg border min-h-[600px] p-8">
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="text-center border-b pb-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{document.title}</h1>
                <p className="text-gray-600">{document.description}</p>
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-gray-900">1. Giới thiệu</h2>
                <p className="text-gray-700 leading-relaxed">
                  Tài liệu này cung cấp hướng dẫn chi tiết về quy trình bán hàng cho sản phẩm iPhone 15 series. Bao gồm
                  các tính năng mới, điểm nổi bật và cách tiếp cận khách hàng hiệu quả.
                </p>

                <h2 className="text-xl font-semibold text-gray-900">2. Tính năng nổi bật</h2>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Camera 48MP với chế độ chụp đêm cải tiến</li>
                  <li>Chip A17 Pro với hiệu năng vượt trội</li>
                  <li>Thiết kế titanium cao cấp</li>
                  <li>Thời lượng pin lên đến 29 giờ</li>
                </ul>

                <h2 className="text-xl font-semibold text-gray-900">3. Quy trình bán hàng</h2>
                <p className="text-gray-700 leading-relaxed">
                  Bước 1: Tìm hiểu nhu cầu khách hàng
                  <br />
                  Bước 2: Giới thiệu sản phẩm phù hợp
                  <br />
                  Bước 3: Demo tính năng nổi bật
                  <br />
                  Bước 4: Tư vấn gói bảo hành và phụ kiện
                </p>
              </div>
            </div>
          </div>
        )

      case "pptx":
        return (
          <div className="bg-gray-100 rounded-lg p-4 min-h-[600px]">
            <div className="bg-white rounded shadow-lg p-8 text-center">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{document.title}</h1>
              <div className="grid grid-cols-2 gap-8 mt-8">
                <div className="bg-red-500 text-white p-6 rounded-lg">
                  <h2 className="text-2xl font-bold mb-2">50%</h2>
                  <p>Giảm giá tối đa</p>
                </div>
                <div className="bg-blue-500 text-white p-6 rounded-lg">
                  <h2 className="text-2xl font-bold mb-2">24/11</h2>
                  <p>Ngày bắt đầu</p>
                </div>
              </div>
              <div className="mt-8 text-left">
                <h3 className="text-xl font-semibold mb-4">Sản phẩm tham gia:</h3>
                <ul className="space-y-2">
                  <li>• iPhone 15 series - Giảm 20%</li>
                  <li>• MacBook Air M2 - Giảm 15%</li>
                  <li>• iPad Pro - Giảm 25%</li>
                  <li>• Apple Watch - Giảm 30%</li>
                </ul>
              </div>
            </div>
          </div>
        )

      default:
        return (
          <div className="bg-gray-100 rounded-lg p-8 text-center min-h-[400px] flex items-center justify-center">
            <div className="space-y-4">
              <FileText className="h-16 w-16 text-gray-400 mx-auto" />
              <div>
                <h3 className="text-lg font-medium text-gray-900">Không thể xem trước</h3>
                <p className="text-gray-500">Loại file này không hỗ trợ xem trước</p>
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CardTitle>Xem trước tài liệu</CardTitle>
            <Badge variant="outline">{document.fileType.toUpperCase()}</Badge>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleZoomOut} disabled={zoom <= 50}>
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="text-sm text-gray-500 min-w-[60px] text-center">{zoom}%</span>
            <Button variant="outline" size="sm" onClick={handleZoomIn} disabled={zoom >= 200}>
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={handleRotate}>
              <RotateCw className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm">
              <ExternalLink className="h-4 w-4 mr-2" />
              Mở rộng
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div
          className="transition-transform duration-200"
          style={{
            transform: `scale(${zoom / 100}) rotate(${rotation}deg)`,
            transformOrigin: "center top",
          }}
        >
          {getPreviewContent()}
        </div>
      </CardContent>
    </Card>
  )
}
