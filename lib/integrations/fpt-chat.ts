// FPT Chat Integration Service
interface FPTChatConfig {
  apiKey: string
  baseUrl: string
  channelId: string
}

interface FPTChatMessage {
  type: "text" | "card" | "button"
  content: string
  title?: string
  subtitle?: string
  buttons?: Array<{
    title: string
    url: string
  }>
}

export class FPTChatService {
  private config: FPTChatConfig

  constructor(config: FPTChatConfig) {
    this.config = config
  }

  async sendNotification(userId: string, message: FPTChatMessage): Promise<boolean> {
    try {
      const response = await fetch(`${this.config.baseUrl}/api/v1/messages`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.config.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          channel_id: this.config.channelId,
          user_id: userId,
          message: message,
        }),
      })

      return response.ok
    } catch (error) {
      console.error("FPT Chat notification failed:", error)
      return false
    }
  }

  async sendDocumentNotification(userId: string, documentTitle: string, documentUrl: string) {
    return this.sendNotification(userId, {
      type: "card",
      title: "Tài liệu mới",
      content: `Tài liệu "${documentTitle}" đã được tải lên hệ thống`,
      buttons: [
        {
          title: "Xem tài liệu",
          url: documentUrl,
        },
      ],
    })
  }

  async sendCommentNotification(userId: string, documentTitle: string, commenterName: string, documentUrl: string) {
    return this.sendNotification(userId, {
      type: "card",
      title: "Bình luận mới",
      content: `${commenterName} đã bình luận về tài liệu "${documentTitle}"`,
      buttons: [
        {
          title: "Xem bình luận",
          url: documentUrl,
        },
      ],
    })
  }
}

// Usage example
export const fptChatService = new FPTChatService({
  apiKey: process.env.FPT_CHAT_API_KEY || "",
  baseUrl: process.env.FPT_CHAT_BASE_URL || "https://api.fptchat.com",
  channelId: process.env.FPT_CHAT_CHANNEL_ID || "",
})
