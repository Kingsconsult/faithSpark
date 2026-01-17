export interface Match {
  id: string
  userId: string
  firstName: string
  age: number
  profileImageUrl?: string
  bio?: string
  compatibilityScore: number
  matchFactors: {
    sharedInterests: number
    faithAlignment: number
    sharedValues: number
    locationProximity: number
  }
  sharedInterests: Array<{ name: string }>
  tags: string[]
  distance: number
}

export interface MatchedUser {
  matchId: string
  user: {
    userId: string
    firstName: string
    profileImageUrl?: string
    lastActiveAt: string
  }
  compatibilityScore: number
  matchedAt: string
  lastMessage?: {
    content: string
    sentAt: string
    isRead: boolean
  }
}
