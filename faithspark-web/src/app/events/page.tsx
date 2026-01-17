'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { eventsService, Event } from '@/lib/api/events'
import { authService } from '@/lib/api/auth'

export default function EventsPage() {
  const router = useRouter()
  const [events, setEvents] = useState<Event[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push('/login')
      return
    }

    loadEvents()
  }, [])

  const loadEvents = async () => {
    try {
      setIsLoading(true)
      const response = await eventsService.getEvents()
      if (response.success) {
        setEvents(response.data)
      }
    } catch (err: any) {
      console.error('Error loading events:', err)
      setError('Failed to load events')
    } finally {
      setIsLoading(false)
    }
  }

  const handleJoinEvent = async (eventId: string) => {
    try {
      const response = await eventsService.joinEvent(eventId)
      if (response.success) {
        // Update the event in the list
        setEvents(events.map(e => e.id === eventId ? response.data : e))
      }
    } catch (err: any) {
      console.error('Error joining event:', err)
      alert(err.response?.data?.error?.message || 'Failed to join event')
    }
  }

  const handleLeaveEvent = async (eventId: string) => {
    try {
      const response = await eventsService.leaveEvent(eventId)
      if (response.success) {
        // Update the event in the list
        setEvents(events.map(e => e.id === eventId ? response.data : e))
      }
    } catch (err: any) {
      console.error('Error leaving event:', err)
      alert('Failed to leave event')
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getEventIcon = (eventType: string) => {
    const icons: Record<string, string> = {
      'bible_study': '📖',
      'prayer_meeting': '🙏',
      'worship': '🎵',
      'service': '🤝',
      'social': '🎉',
      'retreat': '⛰️',
      'other': '📅'
    }
    return icons[eventType] || '📅'
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading events...</p>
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
            <h1 className="text-xl font-bold text-neutral-900">Events</h1>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push('/events/create')}
              className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition"
            >
              + Create Event
            </button>
            <button
              onClick={() => router.push('/matches')}
              className="text-neutral-600 hover:text-neutral-900"
            >
              Matches
            </button>
            <button
              onClick={() => router.push('/messages')}
              className="text-neutral-600 hover:text-neutral-900"
            >
              Messages
            </button>
            <button
              onClick={() => router.push('/profile')}
              className="text-neutral-600 hover:text-neutral-900"
            >
              Profile
            </button>
            <button
              onClick={() => authService.logout()}
              className="text-neutral-600 hover:text-neutral-900"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Events Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6">
            {error}
          </div>
        )}

        {events.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-4xl mb-4">📅</p>
            <p className="text-neutral-600 mb-4">No upcoming events</p>
            <p className="text-neutral-500 text-sm">Check back later for community events</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                {/* Event Header */}
                <div className="bg-gradient-to-br from-primary-500 to-secondary-500 p-6 text-white">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="text-4xl">{getEventIcon(event.eventType)}</div>
                    {event.isOnline && (
                      <span className="px-2 py-1 bg-white/20 rounded-full text-xs">Online</span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                  {event.organizerName && (
                    <p className="text-sm text-primary-50">
                      Organized by {event.organizerName}
                    </p>
                  )}
                </div>

                {/* Event Details */}
                <div className="p-6">
                  <div className="space-y-3 mb-4">
                    <div className="flex items-start gap-2 text-sm">
                      <span className="text-lg">📅</span>
                      <span className="text-neutral-600">{formatDate(event.startTime)}</span>
                    </div>
                    {event.isOnline ? (
                      <div className="flex items-start gap-2 text-sm">
                        <span className="text-lg">💻</span>
                        <span className="text-neutral-600">Online Event</span>
                      </div>
                    ) : (
                      event.locationName && (
                        <div className="flex items-start gap-2 text-sm">
                          <span className="text-lg">📍</span>
                          <span className="text-neutral-600">{event.locationName}</span>
                        </div>
                      )
                    )}
                    <div className="flex items-start gap-2 text-sm">
                      <span className="text-lg">👥</span>
                      <span className="text-neutral-600">
                        {event.currentParticipants}
                        {event.maxParticipants && `/${event.maxParticipants}`} participants
                      </span>
                    </div>
                  </div>

                  <p className="text-neutral-600 text-sm mb-4 line-clamp-3">
                    {event.description}
                  </p>

                  {/* Action Button */}
                  {event.isParticipating ? (
                    <button
                      onClick={() => handleLeaveEvent(event.id)}
                      className="w-full bg-neutral-100 text-neutral-700 py-3 rounded-xl font-semibold hover:bg-neutral-200 transition"
                    >
                      Leave Event
                    </button>
                  ) : (
                    <button
                      onClick={() => handleJoinEvent(event.id)}
                      className="w-full bg-primary-500 text-white py-3 rounded-xl font-semibold hover:bg-primary-600 transition"
                      disabled={
                        event.maxParticipants !== undefined &&
                        event.currentParticipants >= event.maxParticipants
                      }
                    >
                      {event.maxParticipants !== undefined &&
                      event.currentParticipants >= event.maxParticipants
                        ? 'Event Full'
                        : 'Join Event'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
