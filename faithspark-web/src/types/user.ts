export interface User {
  id: string
  email: string
  firstName: string
  age: number
  gender: 'male' | 'female' | 'other'
  location: {
    city: string
    state: string
  }
  denomination?: string
  churchInvolvement?: 'active' | 'occasional' | 'exploring'
  bio?: string
  profileImageUrl?: string
  additionalImages?: string[]
  relationshipIntention?: 'friendship' | 'courtship' | 'serious_relationship'
  idealFirstDate?: string
  interests?: Interest[]
  values?: string[]
  isEmailVerified: boolean
  isFaceVerified: boolean
  lastActiveAt?: string
}

export interface Interest {
  id: string
  name: string
  category: string
  icon?: string
}

export interface UserPreference {
  preferredAgeMin: number
  preferredAgeMax: number
  preferredGender?: string
  maxDistanceKm: number
  mustBeFaceVerified: boolean
  preferredChurchInvolvement?: string[]
}
