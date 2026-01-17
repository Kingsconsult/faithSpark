'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { messagesService, Conversation } from '@/lib/api/messages'
import { authService } from '@/lib/api/auth'
import { getImageUrl } from '@/lib/utils/image'

export default function MessagesPage() {
  const router = useRouter()
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push('/login')
      return
    }

    loadConversations()
  }, [])

  const loadConversations = async () => {
    try {
      setIsLoading(true)
      const response = await messagesService.getConversations()
      if (response.success) {
        setConversations(response.data)
      }
    } catch (err: any) {
      console.error('Error loading conversations:', err)
      setError('Failed to load conversations')
    } finally {
      setIsLoading(false)
    }
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))

    if (hours < 1) {
      const minutes = Math.floor(diff / (1000 * 60))
      return `${minutes}m ago`
    } else if (hours < 24) {
      return `${hours}h ago`
    } else {
      return date.toLocaleDateString()
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading messages...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
              <span className="text-xl">✝️</span>
            </div>
            <h1 className="text-xl font-bold text-neutral-900">Messages</h1>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push('/matches')}
              className="text-neutral-600 hover:text-neutral-900"
            >
              Matches
            </button>
            <button
              onClick={() => router.push('/events')}
              className="text-neutral-600 hover:text-neutral-900"
            >
              Events
            </button>
            <button
              onClick={() => router.push('/profile')}
              className="text-neutral-600 hover:text-neutral-900"
            >
              Profile
            </button>
          </div>
        </div>
      </div>

      {/* Conversations List */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-4">
            {error}
          </div>
        )}

        {conversations.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-4xl mb-4">💬</p>
            <p className="text-neutral-600 mb-4">No messages yet</p>
            <button
              onClick={() => router.push('/matches')}
              className="bg-primary-500 text-white px-6 py-2 rounded-xl hover:bg-primary-600 transition"
            >
              Find Matches
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {conversations.map((conversation) => (
              <button
                key={conversation.userId}
                onClick={() => router.push(`/messages/${conversation.userId}`)}
                className="w-full flex items-center gap-4 p-4 border-b border-neutral-100 hover:bg-neutral-50 transition text-left"
              >
                {/* Profile Picture */}
                <div className="relative flex-shrink-0">
                  {conversation.userProfileImage ? (
                    <img
                      src={getImageUrl(conversation.userProfileImage) || ''}
                      alt={conversation.userName}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
                      <span className="text-2xl">👤</span>
                    </div>
                  )}
                  {conversation.unreadCount > 0 && (
                    <div className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                      {conversation.unreadCount}
                    </div>
                  )}
                </div>

                {/* Message Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-neutral-900 truncate">
                      {conversation.userName}
                    </h3>
                    <span className="text-xs text-neutral-500 flex-shrink-0">
                      {formatTime(conversation.lastMessageTime)}
                    </span>
                  </div>
                  <p
                    className={`text-sm truncate ${
                      conversation.unreadCount > 0
                        ? 'text-neutral-900 font-medium'
                        : 'text-neutral-600'
                    }`}
                  >
                    {conversation.lastMessage}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
