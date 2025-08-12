"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Send, Bot, User, FileText, Paperclip, MoreVertical } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
  documentContext?: {
    id: string
    title: string
    type: string
  }
  sources?: Array<{
    id: string
    title: string
    excerpt: string
  }>
}

interface ChatSession {
  id: string
  title: string
  lastMessage: Date
  messageCount: number
}

const mockSessions: ChatSession[] = [
  {
    id: "1",
    title: "Hỏi về bảng giá iPhone 15",
    lastMessage: new Date("2024-12-15T14:30:00Z"),
    messageCount: 8,
  },
  {
    id: "2",
    title: "Chính sách bảo hành sản phẩm",
    lastMessage: new Date("2024-12-15T10:15:00Z"),
    messageCount: 5,
  },
  {
    id: "3",
    title: "Quy trình bán hàng mới",
    lastMessage: new Date("2024-12-14T16:45:00Z"),
    messageCount: 12,
  },
]

const mockMessages: Message[] = [
  {
    id: "1",
    type: "assistant",
    content:
      "Xin chào! Tôi là AI Assistant của Insight Hub. Tôi có thể giúp bạn tìm hiểu thông tin từ các tài liệu, trả lời câu hỏi về sản phẩm, chính sách, và hướng dẫn bán hàng. Bạn cần hỗ trợ gì hôm nay?",
    timestamp: new Date("2024-12-15T14:00:00Z"),
  },
  {
    id: "2",
    type: "user",
    content: "Giá iPhone 15 Pro Max hiện tại là bao nhiêu?",
    timestamp: new Date("2024-12-15T14:01:00Z"),
  },
  {
    id: "3",
    type: "assistant",
    content:
      "Dựa trên bảng giá mới nhất, iPhone 15 Pro Max có các mức giá sau:\n\n• 256GB: 34.990.000 VNĐ\n• 512GB: 40.990.000 VNĐ\n• 1TB: 46.990.000 VNĐ\n\nGiá này đã bao gồm VAT và có thể áp dụng các chương trình khuyến mãi theo thời điểm. Bạn có muốn biết thêm về các chương trình ưu đãi hiện tại không?",
    timestamp: new Date("2024-12-15T14:01:30Z"),
    sources: [
      {
        id: "doc-123",
        title: "Bảng giá iPhone 15 Series Q4 2024",
        excerpt: "iPhone 15 Pro Max 256GB: 34.990.000 VNĐ, 512GB: 40.990.000 VNĐ...",
      },
    ],
  },
]

export function ChatInterface() {
  const { user } = useAuth()
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [sessions, setSessions] = useState<ChatSession[]>(mockSessions)
  const [currentSessionId, setCurrentSessionId] = useState<string>("1")
  const [inputMessage, setInputMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showSessions, setShowSessions] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputMessage,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content:
          "Tôi đang xử lý câu hỏi của bạn dựa trên các tài liệu có sẵn. Đây là một phản hồi mẫu từ AI Assistant. Trong thực tế, tôi sẽ phân tích nội dung tài liệu và đưa ra câu trả lời chính xác nhất.",
        timestamp: new Date(),
        sources: [
          {
            id: "doc-example",
            title: "Tài liệu liên quan",
            excerpt: "Đoạn trích từ tài liệu có thông tin liên quan...",
          },
        ],
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsLoading(false)
    }, 1500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const createNewSession = () => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: "Cuộc trò chuyện mới",
      lastMessage: new Date(),
      messageCount: 0,
    }
    setSessions((prev) => [newSession, ...prev])
    setCurrentSessionId(newSession.id)
    setMessages([
      {
        id: "welcome",
        type: "assistant",
        content: "Xin chào! Tôi có thể giúp gì cho bạn hôm nay?",
        timestamp: new Date(),
      },
    ])
  }

  return (
    <div className="flex h-full">
      {/* Chat Sessions Sidebar */}
      {showSessions && (
        <div className="w-80 border-r border-gray-200 bg-gray-50">
          <div className="p-4 border-b border-gray-200">
            <Button onClick={createNewSession} className="w-full">
              Cuộc trò chuyện mới
            </Button>
          </div>

          <div className="overflow-y-auto h-full pb-20">
            {sessions.map((session) => (
              <div
                key={session.id}
                className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-white transition-colors ${
                  currentSessionId === session.id ? "bg-white border-l-4 border-l-blue-500" : ""
                }`}
                onClick={() => setCurrentSessionId(session.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-900 truncate">{session.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {session.messageCount} tin nhắn • {session.lastMessage.toLocaleDateString("vi-VN")}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" className="ml-2">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-gray-200 bg-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Bot className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <h2 className="font-medium text-gray-900">AI Assistant</h2>
                <p className="text-xs text-gray-500">Trực tuyến • Phản hồi trong vài giây</p>
              </div>
            </div>

            <Button variant="ghost" size="sm" onClick={() => setShowSessions(!showSessions)}>
              {showSessions ? "Ẩn" : "Hiện"} lịch sử
            </Button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}>
              {message.type === "assistant" && (
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="h-4 w-4 text-blue-600" />
                </div>
              )}

              <div className={`max-w-2xl ${message.type === "user" ? "order-first" : ""}`}>
                <Card className={message.type === "user" ? "bg-blue-600 text-white" : "bg-white"}>
                  <CardContent className="p-4">
                    <div className="whitespace-pre-wrap text-sm">{message.content}</div>

                    {message.sources && message.sources.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <p className="text-xs text-gray-500 mb-2">Nguồn tham khảo:</p>
                        {message.sources.map((source) => (
                          <div key={source.id} className="flex items-start gap-2 p-2 bg-gray-50 rounded text-xs">
                            <FileText className="h-3 w-3 text-gray-400 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-gray-700">{source.title}</p>
                              <p className="text-gray-500 mt-1">{source.excerpt}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                <p className="text-xs text-gray-500 mt-1 px-1">{formatTime(message.timestamp)}</p>
              </div>

              {message.type === "user" && (
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="h-4 w-4 text-gray-600" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Bot className="h-4 w-4 text-blue-600" />
              </div>
              <Card className="bg-white">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-500">AI đang suy nghĩ...</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="flex items-end gap-3">
            <Button variant="ghost" size="sm">
              <Paperclip className="h-4 w-4" />
            </Button>

            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Nhập câu hỏi của bạn..."
                className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 pr-12 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                rows={1}
                style={{ minHeight: "44px", maxHeight: "120px" }}
              />

              <Button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isLoading}
                size="sm"
                className="absolute right-2 bottom-2"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <p className="text-xs text-gray-500 mt-2 text-center">
            AI có thể mắc lỗi. Hãy kiểm tra thông tin quan trọng từ tài liệu gốc.
          </p>
        </div>
      </div>
    </div>
  )
}
