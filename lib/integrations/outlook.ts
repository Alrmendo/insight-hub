// Outlook Integration Service
interface OutlookConfig {
  clientId: string
  clientSecret: string
  tenantId: string
}

interface EmailNotification {
  to: string[]
  subject: string
  body: string
  isHtml?: boolean
  priority?: "low" | "normal" | "high"
}

export class OutlookService {
  private config: OutlookConfig
  private accessToken?: string

  constructor(config: OutlookConfig) {
    this.config = config
  }

  private async getAccessToken(): Promise<string> {
    if (this.accessToken) return this.accessToken

    try {
      const response = await fetch(`https://login.microsoftonline.com/${this.config.tenantId}/oauth2/v2.0/token`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          client_id: this.config.clientId,
          client_secret: this.config.clientSecret,
          scope: "https://graph.microsoft.com/.default",
          grant_type: "client_credentials",
        }),
      })

      const data = await response.json()
      this.accessToken = data.access_token
      return this.accessToken
    } catch (error) {
      console.error("Failed to get Outlook access token:", error)
      throw error
    }
  }

  async sendEmail(notification: EmailNotification): Promise<boolean> {
    try {
      const accessToken = await this.getAccessToken()

      const emailData = {
        message: {
          subject: notification.subject,
          body: {
            contentType: notification.isHtml ? "HTML" : "Text",
            content: notification.body,
          },
          toRecipients: notification.to.map((email) => ({
            emailAddress: { address: email },
          })),
          importance: notification.priority || "normal",
        },
      }

      const response = await fetch("https://graph.microsoft.com/v1.0/me/sendMail", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(emailData),
      })

      return response.ok
    } catch (error) {
      console.error("Outlook email notification failed:", error)
      return false
    }
  }

  async sendDocumentNotification(emails: string[], documentTitle: string, uploaderName: string, documentUrl: string) {
    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Tài liệu mới được tải lên</h2>
        <p>Xin chào,</p>
        <p><strong>${uploaderName}</strong> đã tải lên tài liệu mới: <strong>"${documentTitle}"</strong></p>
        <div style="margin: 20px 0; padding: 15px; background-color: #f3f4f6; border-radius: 8px;">
          <p style="margin: 0;"><strong>Tài liệu:</strong> ${documentTitle}</p>
          <p style="margin: 5px 0 0 0;"><strong>Người tải lên:</strong> ${uploaderName}</p>
        </div>
        <a href="${documentUrl}" style="display: inline-block; padding: 10px 20px; background-color: #2563eb; color: white; text-decoration: none; border-radius: 5px;">Xem tài liệu</a>
        <p style="margin-top: 20px; font-size: 12px; color: #6b7280;">
          Đây là email tự động từ hệ thống Insight Hub. Vui lòng không trả lời email này.
        </p>
      </div>
    `

    return this.sendEmail({
      to: emails,
      subject: `[Insight Hub] Tài liệu mới: ${documentTitle}`,
      body: htmlBody,
      isHtml: true,
      priority: "normal",
    })
  }

  async sendCommentNotification(
    emails: string[],
    documentTitle: string,
    commenterName: string,
    commentText: string,
    documentUrl: string,
  ) {
    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Bình luận mới</h2>
        <p>Xin chào,</p>
        <p><strong>${commenterName}</strong> đã bình luận về tài liệu <strong>"${documentTitle}"</strong></p>
        <div style="margin: 20px 0; padding: 15px; background-color: #f3f4f6; border-radius: 8px;">
          <p style="margin: 0;"><strong>Bình luận:</strong></p>
          <p style="margin: 10px 0; font-style: italic;">"${commentText}"</p>
          <p style="margin: 5px 0 0 0;"><strong>Người bình luận:</strong> ${commenterName}</p>
        </div>
        <a href="${documentUrl}" style="display: inline-block; padding: 10px 20px; background-color: #2563eb; color: white; text-decoration: none; border-radius: 5px;">Xem bình luận</a>
        <p style="margin-top: 20px; font-size: 12px; color: #6b7280;">
          Đây là email tự động từ hệ thống Insight Hub. Vui lòng không trả lời email này.
        </p>
      </div>
    `

    return this.sendEmail({
      to: emails,
      subject: `[Insight Hub] Bình luận mới về: ${documentTitle}`,
      body: htmlBody,
      isHtml: true,
      priority: "normal",
    })
  }
}

// Usage example
export const outlookService = new OutlookService({
  clientId: process.env.OUTLOOK_CLIENT_ID || "",
  clientSecret: process.env.OUTLOOK_CLIENT_SECRET || "",
  tenantId: process.env.OUTLOOK_TENANT_ID || "",
})
