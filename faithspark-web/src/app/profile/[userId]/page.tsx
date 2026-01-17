'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { profileService, UserProfile } from '@/lib/api/profile'
import { authService } from '@/lib/api/auth'

export default function ViewUserProfilePage() {
  const router = useRouter()
  const params = useParams()
  const userId = params.userId as string

  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push('/login')
      return
    }

    loadProfile()
  }, [userId])

  const loadProfile = async () => {
    try {
      setIsLoading(true)
      const response = await profileService.getUserProfile(userId)
      if (response.success) {
        setProfile(response.data)
      }
    } catch (err: any) {
      console.error('Error loading profile:', err)
      setError('Failed to load profile')
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading profile...</p>
        </div>
      </div>
    )
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Profile not found'}</p>
          <button
            onClick={() => router.back()}
            className="bg-primary-500 text-white px-6 py-2 rounded-xl hover:bg-primary-600 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-neutral-900">{profile.firstName}'s Profile</h1>
          <button
            onClick={() => router.back()}
            className="text-neutral-600 hover:text-neutral-900"
          >
            ← Back
          </button>
        </div>
      </div>

      {/* Profile Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          {/* Profile Header with Image */}
          <div className="relative h-64 bg-gradient-to-br from-primary-100 to-secondary-100">
            {profile.profileImageUrl ? (
              <img
                src={profile.profileImageUrl}
                alt={profile.firstName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-6xl">👤</span>
              </div>
            )}
          </div>

          {/* Profile Info */}
          <div className="p-8 space-y-6">
            {/* Basic Info */}
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-2">
                {profile.firstName}, {profile.age}
              </h2>
              <p className="text-neutral-600">
                📍 {profile.locationCity}, {profile.locationState}
              </p>
            </div>

            {/* Bio */}
            {profile.bio && (
              <div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">About</h3>
                <p className="text-neutral-700">{profile.bio}</p>
              </div>
            )}

            {/* Faith Journey */}
            {profile.faithBio && (
              <div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">Faith Journey</h3>
                <p className="text-neutral-700">{profile.faithBio}</p>
              </div>
            )}

            {/* Faith Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {profile.denomination && (
                <div>
                  <h4 className="text-sm font-medium text-neutral-500 mb-1">Denomination</h4>
                  <p className="text-neutral-900 capitalize">{profile.denomination.replace('_', ' ')}</p>
                </div>
              )}

              {profile.churchInvolvement && (
                <div>
                  <h4 className="text-sm font-medium text-neutral-500 mb-1">Church Involvement</h4>
                  <p className="text-neutral-900 capitalize">{profile.churchInvolvement.replace('_', ' ')}</p>
                </div>
              )}

              {profile.relationshipIntention && (
                <div>
                  <h4 className="text-sm font-medium text-neutral-500 mb-1">Looking For</h4>
                  <p className="text-neutral-900 capitalize">{profile.relationshipIntention.replace('_', ' ')}</p>
                </div>
              )}

              {profile.idealFirstDate && (
                <div>
                  <h4 className="text-sm font-medium text-neutral-500 mb-1">Ideal First Date</h4>
                  <p className="text-neutral-900">{profile.idealFirstDate}</p>
                </div>
              )}
            </div>

            {/* Verification Badges */}
            <div className="flex gap-3">
              {profile.isEmailVerified && (
                <span className="px-3 py-1 bg-green-50 text-green-700 text-sm rounded-full flex items-center gap-1">
                  ✓ Email Verified
                </span>
              )}
              {profile.isFaceVerified && (
                <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full flex items-center gap-1">
                  ✓ Face Verified
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
