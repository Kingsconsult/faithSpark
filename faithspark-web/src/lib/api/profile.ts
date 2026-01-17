import { apiClient } from './client'
import { User } from './auth'

export interface UpdateProfileRequest {
  firstName?: string
  age?: number
  locationCity?: string
  locationState?: string
  denomination?: string
  churchInvolvement?: string
  faithBio?: string
  bio?: string
  relationshipIntention?: string
  idealFirstDate?: string
}

export interface UserProfile {
  id: string
  firstName: string
  age: number
  gender: string
  bio?: string
  faithBio?: string
  denomination?: string
  churchInvolvement?: string
  relationshipIntention?: string
  idealFirstDate?: string
  locationCity?: string
  locationState?: string
  locationCountry?: string
  profileImageUrl?: string
  additionalImages?: string
  isEmailVerified: boolean
  isFaceVerified: boolean
  lastActiveAt?: string
}

export interface ProfileResponse {
  success: boolean
  data: User
  message: string
  timestamp: string
}

export interface UserProfileResponse {
  success: boolean
  data: UserProfile
  message: string
  timestamp: string
}

export const profileService = {
  async getProfile(): Promise<ProfileResponse> {
    const response = await apiClient.get<ProfileResponse>('/profile')
    return response.data
  },

  async getUserProfile(userId: string): Promise<UserProfileResponse> {
    const response = await apiClient.get<UserProfileResponse>(`/profile/${userId}`)
    return response.data
  },

  async updateProfile(data: UpdateProfileRequest): Promise<ProfileResponse> {
    const response = await apiClient.put<ProfileResponse>('/profile', data)
    return response.data
  }
}
