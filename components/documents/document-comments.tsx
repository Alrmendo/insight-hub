"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star, MessageCircle, ThumbsUp, Reply, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useAuth } from "@/hooks/use-auth"

interface DocumentCommentsProps {
  documentId: string
}

interface Comment {
  id: string
  author: string
  content: string
  createdAt: string
  rating?: number
  likes: number
  replies: Comment[]
  isLiked: boolean
}

const mockComments: Comment[] = [
  {
    id: "1",
    author: "Trần Thị B",
    content: "Tài liệu rất hữu ích! Thông tin về giá cả rất chi tiết và cập nhật. Cảm ơn team đã chuẩn bị.",
    createdAt: "2024-12-15T14:30:00Z",
    rating: 5,
    likes: 3,
    isLiked: false,
    replies: [
      {
        id: "1-1",
        author: "Nguyễn Văn A",
        content: "Cảm ơn feedback! Chúng tôi sẽ tiếp tục cập nhật thường xuyên.",
        createdAt: "2024-12-15T15:00:00Z",
        likes: 1,
        isLiked: true,
        replies: [],
      },
    ],
  },
  {
    id: "2",
    author: "Lê Văn C",
    content: "Có thể bổ sung thêm thông tin về chính sách bảo hành không? Khách hàng thường hỏi về điều này.",
    createdAt: "2024-12-14T16:20:00Z",
    rating: 4,
    likes: 2,
    isLiked: false,
    replies: [],
  },
]

export function DocumentComments({ documentId }: DocumentCommentsProps) {
  const { user, canAccess } = useAuth()
  const [comments, setComments] = useState<Comment[]>(mockComments)
  const [newComment, setNewComment] = useState("")
  const [newRating, setNewRating] = useState(0)
  const [replyTo, setReplyTo] = useState<string | null>(null)
  const [replyContent, setReplyContent] = useState("")

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const handleSubmitComment = () => {
    if (!newComment.trim()) return

    const comment: Comment = {
      id: Date.now().toString(),
      author: user?.name || "Anonymous",
      content: newComment,
      createdAt: new Date().toISOString(),
      rating: newRating || undefined,
      likes: 0,
      isLiked: false,
      replies: [],
    }

    setComments([comment, ...comments])
    setNewComment("")
    setNewRating(0)
  }

  const handleSubmitReply = (parentId: string) => {
    if (!replyContent.trim()) return

    const reply: Comment = {
      id: `${parentId}-${Date.now()}`,
      author: user?.name || "Anonymous",
      content: replyContent,
      createdAt: new Date().toISOString(),
      likes: 0,
      isLiked: false,
      replies: [],
    }

    setComments(
      comments.map((comment) =>
        comment.id === parentId ? { ...comment, replies: [...comment.replies, reply] } : comment,
      ),
    )

    setReplyContent("")
    setReplyTo(null)
  }

  const handleLike = (commentId: string) => {
    setComments(
      comments.map((comment) => {
        if (comment.id === commentId) {
          return {
            ...comment,
            likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1,
            isLiked: !comment.isLiked,
          }
        }
        return {
          ...comment,
          replies: comment.replies.map((reply) =>
            reply.id === commentId
              ? {
                  ...reply,
                  likes: reply.isLiked ? reply.likes - 1 : reply.likes + 1,
                  isLiked: !reply.isLiked,
                }
              : reply,
          ),
        }
      }),
    )
  }

  const averageRating =
    comments.filter((c) => c.rating).reduce((sum, c) => sum + (c.rating || 0), 0) /
      comments.filter((c) => c.rating).length || 0

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Bình luận & Đánh giá
              </CardTitle>
              <CardDescription>{comments.length} bình luận</CardDescription>
            </div>
            <div className="text-center">
              <div className="flex items-center gap-1 mb-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${star <= averageRating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-500">{averageRating.toFixed(1)}/5</p>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Add Comment */}
      {canAccess("documents", "comment") && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Thêm bình luận</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Rating */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Đánh giá (tùy chọn)</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-5 w-5 cursor-pointer transition-colors ${
                      star <= newRating ? "text-yellow-400 fill-current" : "text-gray-300 hover:text-yellow-200"
                    }`}
                    onClick={() => setNewRating(star)}
                  />
                ))}
              </div>
            </div>

            {/* Comment */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Bình luận</label>
              <Textarea
                placeholder="Chia sẻ ý kiến của bạn về tài liệu này..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows={3}
              />
            </div>

            <Button onClick={handleSubmitComment} disabled={!newComment.trim()}>
              Gửi bình luận
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Comments List */}
      <div className="space-y-4">
        {comments.map((comment) => (
          <Card key={comment.id}>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {/* Comment Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>{comment.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{comment.author}</p>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-gray-500">{formatDate(comment.createdAt)}</p>
                        {comment.rating && (
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-3 w-3 ${
                                  star <= comment.rating! ? "text-yellow-400 fill-current" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Báo cáo</DropdownMenuItem>
                      {user?.name === comment.author && <DropdownMenuItem>Xóa</DropdownMenuItem>}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {/* Comment Content */}
                <p className="text-gray-700">{comment.content}</p>

                {/* Comment Actions */}
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLike(comment.id)}
                    className={comment.isLiked ? "text-blue-600" : ""}
                  >
                    <ThumbsUp className="h-4 w-4 mr-1" />
                    {comment.likes}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setReplyTo(comment.id)}>
                    <Reply className="h-4 w-4 mr-1" />
                    Trả lời
                  </Button>
                </div>

                {/* Reply Form */}
                {replyTo === comment.id && (
                  <div className="space-y-2 pl-11">
                    <Textarea
                      placeholder="Viết câu trả lời..."
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                      rows={2}
                    />
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => handleSubmitReply(comment.id)}>
                        Gửi
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => setReplyTo(null)}>
                        Hủy
                      </Button>
                    </div>
                  </div>
                )}

                {/* Replies */}
                {comment.replies.length > 0 && (
                  <div className="space-y-3 pl-11 border-l-2 border-gray-100">
                    {comment.replies.map((reply) => (
                      <div key={reply.id} className="space-y-2">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-xs">{reply.author.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">{reply.author}</p>
                            <p className="text-xs text-gray-500">{formatDate(reply.createdAt)}</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700">{reply.content}</p>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleLike(reply.id)}
                            className={`text-xs ${reply.isLiked ? "text-blue-600" : ""}`}
                          >
                            <ThumbsUp className="h-3 w-3 mr-1" />
                            {reply.likes}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
