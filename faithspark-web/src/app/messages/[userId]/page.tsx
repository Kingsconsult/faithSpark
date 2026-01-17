'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { messagesService, Message } from '@/lib/api/messages'
import { authService } from '@/lib/api/auth'

export default function ConversationPage() {
  const router = useRouter()
  const params = useParams()
  const userId = params.userId as string

  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSending, setIsSending] = useState(false)
  const [currentUserId, setCurrentUserId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isInitialLoad, setIsInitialLoad] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const pollingIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const lastMessageIdRef = useRef<string | null>(null)

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push('/login')
      return
    }

    const user = authService.getCurrentUser()
    setCurrentUserId(user?.id || null)
    loadMessages()

    // Poll for new messages every 2 seconds
    pollingIntervalRef.current = setInterval(() => {
      loadMessages(false) // Don't show loader on polling
    }, 2000)

    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current)
      }
    }
  }, [userId])

  const loadMessages = async (showLoader = true) => {
    try {
      if (showLoader) setIsLoading(true)
      const response = await messagesService.getConversationMessages(userId)
      if (response.success) {
        const newMessages = response.data
        const newLastMessageId = newMessages.length > 0 ? newMessages[newMessages.length - 1].id : null

        setMessages(newMessages)
        lastMessageIdRef.current = newLastMessageId

        // Only scroll to bottom on initial load, not on polling
        if (isInitialLoad && showLoader) {
          setIsInitialLoad(false)
          setTimeout(() => scrollToBottom(), 100)
        }
      }
    } catch (err: any) {
      console.error('Error loading messages:', err)
      if (showLoader) setError('Failed to load messages')
    } finally {
      if (showLoader) setIsLoading(false)
    }
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || isSending) return

    setIsSending(true)

    try {
      const response = await messagesService.sendMessage({
        receiverId: userId,
        content: newMessage.trim(),
      })

      if (response.success) {
        setMessages(prev => [...prev, response.data])
        setNewMessage('')
        setTimeout(() => scrollToBottom(), 100)
      }
    } catch (err: any) {
      console.error('Error sending message:', err)
      setError('Failed to send message')
    } finally {
      setIsSending(false)
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading conversation...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push('/messages')}
              className="text-neutral-600 hover:text-neutral-900 mr-2"
            >
              ← Back
            </button>
            <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
              <span className="text-xl">💬</span>
            </div>
            <h1 className="text-xl font-bold text-neutral-900">Conversation</h1>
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

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 text-center">
          {error}
        </div>
      )}

      {/* Messages Area */}
      <div className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <div className="max-w-4xl mx-auto space-y-4">
            {messages.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-4xl mb-4">👋</p>
                <p className="text-neutral-600">No messages yet. Start the conversation!</p>
              </div>
            ) : (
              messages.map((message) => {
                const isCurrentUser = message.senderId === currentUserId
                return (
                  <div
                    key={message.id}
                    className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[70%] px-4 py-3 rounded-2xl ${
                        isCurrentUser
                          ? 'bg-primary-500 text-white rounded-br-none'
                          : 'bg-white text-neutral-900 rounded-bl-none shadow-sm'
                      }`}
                    >
                      <p className="text-sm mb-1">{message.content}</p>
                      <p
                        className={`text-xs ${
                          isCurrentUser ? 'text-primary-100' : 'text-neutral-500'
                        }`}
                      >
                        {formatTime(message.sentAt)}
                      </p>
                    </div>
                  </div>
                )
              })
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Message Input */}
        <div className="bg-white border-t border-neutral-200 px-4 py-4">
          <form onSubmit={handleSendMessage} className="max-w-4xl mx-auto">
            <div className="flex gap-3">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                disabled={isSending}
                className="flex-1 px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none disabled:bg-neutral-100"
              />
              <button
                type="submit"
                disabled={isSending || !newMessage.trim()}
                className="bg-primary-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSending ? 'Sending...' : 'Send'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
