import { apiClient } from './client'

export interface Event {
  id: string
  title: string
  description: string
  eventType: string
  startTime: string
  endTime?: string
  locationName?: string
  locationAddress?: string
  isOnline: boolean
  onlineLink?: string
  maxParticipants?: number
  currentParticipants: number
  organizerId?: string
  organizerName?: string
  isParticipating: boolean
  imageUrl?: string
  createdAt: string
}

export interface EventsResponse {
  success: boolean
  data: Event[]
  message: string
  timestamp: string
}

export interface EventResponse {
  success: boolean
  data: Event
  message: string
  timestamp: string
}

export interface CreateEventRequest {
  title: string
  description: string
  eventType: string
  startTime: string
  endTime?: string
  isOnline: boolean
  locationName?: string
  locationAddress?: string
  onlineLink?: string
  maxParticipants?: number
  imageUrl?: string
}

export const eventsService = {
  async getEvents(): Promise<EventsResponse> {
    const response = await apiClient.get<EventsResponse>('/events')
    return response.data
  },

  async createEvent(data: CreateEventRequest): Promise<EventResponse> {
    const response = await apiClient.post<EventResponse>('/events', data)
    return response.data
  },

  async getEventById(eventId: string): Promise<EventResponse> {
    const response = await apiClient.get<EventResponse>(`/events/${eventId}`)
    return response.data
  },

  async joinEvent(eventId: string): Promise<EventResponse> {
    const response = await apiClient.post<EventResponse>(`/events/${eventId}/join`)
    return response.data
  },

  async leaveEvent(eventId: string): Promise<EventResponse> {
    const response = await apiClient.post<EventResponse>(`/events/${eventId}/leave`)
    return response.data
  }
}
