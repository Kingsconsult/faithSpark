import { apiClient } from './client'

export interface Message {
  id: string
  senderId: string
  senderName: string
  receiverId: string
  receiverName: string
  content: string
  isRead: boolean
  sentAt: string
}

export interface Conversation {
  userId: string
  userName: string
  userProfileImage?: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
}

export interface SendMessageRequest {
  receiverId: string
  content: string
}

export interface MessagesResponse {
  success: boolean
  data: Message[]
  message: string
  timestamp: string
}

export interface ConversationsResponse {
  success: boolean
  data: Conversation[]
  message: string
  timestamp: string
}

export interface MessageResponse {
  success: boolean
  data: Message
  message: string
  timestamp: string
}

export const messagesService = {
  async getConversations(): Promise<ConversationsResponse> {
    const response = await apiClient.get<ConversationsResponse>('/messages/conversations')
    return response.data
  },

  async getConversationMessages(userId: string): Promise<MessagesResponse> {
    const response = await apiClient.get<MessagesResponse>(`/messages/conversation/${userId}`)
    return response.data
  },

  async sendMessage(data: SendMessageRequest): Promise<MessageResponse> {
    const response = await apiClient.post<MessageResponse>('/messages/send', data)
    return response.data
  },

  async markAsRead(messageId: string): Promise<void> {
    await apiClient.put(`/messages/${messageId}/read`)
  }
}
