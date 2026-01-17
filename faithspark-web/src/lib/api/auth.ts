import { apiClient } from './client'

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  firstName: string
  age: number
  gender: string
  locationCity?: string
  locationState?: string
}

export interface User {
  id: string
  email: string
  firstName: string
  age: number
  gender: string
  locationCity?: string
  locationState?: string
  locationCountry?: string
  denomination?: string
  churchInvolvement?: string
  faithBio?: string
  bio?: string
  profileImageUrl?: string
  relationshipIntention?: string
  idealFirstDate?: string
  isEmailVerified: boolean
  isFaceVerified: boolean
  isActive: boolean
  lastActiveAt?: string
  createdAt: string
}

export interface AuthResponse {
  success: boolean
  data: {
    accessToken: string
    tokenType: string
    user: User
  }
  message: string
  timestamp: string
}

export const authService = {
  async login(data: LoginRequest): Promise<AuthResponse> {

    const response = await apiClient.post<AuthResponse>('/auth/login', data)

    // Store token in localStorage
    if (typeof window !== 'undefined' && response.data.success && response.data.data.accessToken) {
      localStorage.setItem('auth_token', response.data.data.accessToken)
      localStorage.setItem('user', JSON.stringify(response.data.data.user))
    }

    return response.data
  },

  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/register', data)

    // Store token in localStorage
    if (typeof window !== 'undefined' && response.data.success && response.data.data.accessToken) {
      localStorage.setItem('auth_token', response.data.data.accessToken)
      localStorage.setItem('user', JSON.stringify(response.data.data.user))
    }

    return response.data
  },

  logout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
  },

  getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
  },

  getToken(): string | null {
    if (typeof window === 'undefined') return null
    return localStorage.getItem('auth_token')
  },

  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false
    return !!localStorage.getItem('auth_token')
  }
}
