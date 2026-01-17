import { apiClient } from './client'

export interface PotentialMatch {
  id: string
  firstName: string
  age: number
  gender: string
  locationCity?: string
  locationState?: string
  denomination?: string
  churchInvolvement?: string
  faithBio?: string
  bio?: string
  profileImageUrl?: string
  additionalImages?: string[]
  relationshipIntention?: string
  idealFirstDate?: string
  interests?: string[]
  values?: string[]
  distanceKm?: number
  compatibilityScore?: number
}

export interface MatchesResponse {
  success: boolean
  data: PotentialMatch[]
  message: string
  timestamp: string
}

export interface LikeResponse {
  success: boolean
  data: {
    isMatch: boolean
  }
  message: string
  timestamp: string
}

export interface PassResponse {
  success: boolean
  data: null
  message: string
  timestamp: string
}

export const matchesService = {
  async getPotentialMatches(limit: number = 10): Promise<MatchesResponse> {
    const response = await apiClient.get<MatchesResponse>(`/matches/potential?limit=${limit}`)
    return response.data
  },

  async likeUser(userId: string): Promise<LikeResponse> {
    const response = await apiClient.post<LikeResponse>(`/matches/like/${userId}`)
    return response.data
  },

  async passUser(userId: string): Promise<PassResponse> {
    const response = await apiClient.post<PassResponse>(`/matches/pass/${userId}`)
    return response.data
  }
}
