'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { matchesService, PotentialMatch } from '@/lib/api/matches'
import { authService } from '@/lib/api/auth'
import { getImageUrl } from '@/lib/utils/image'

export default function MatchesPage() {
  const router = useRouter()
  const [matches, setMatches] = useState<PotentialMatch[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Check authentication
    if (!authService.isAuthenticated()) {
      router.push('/login')
      return
    }

    loadMatches()
  }, [])

  const loadMatches = async () => {
    try {
      setIsLoading(true)
      const response = await matchesService.getPotentialMatches(10)
      if (response.success) {
        setMatches(response.data)
      }
    } catch (err: any) {
      console.error('Error loading matches:', err)
      setError('Failed to load matches')
    } finally {
      setIsLoading(false)
    }
  }

  const handleLike = async () => {
    if (!currentMatch) return

    try {
      const response = await matchesService.likeUser(currentMatch.id)
      if (response.success && response.data.isMatch) {
        // Show match notification
        alert(`🎉 It's a Match with ${currentMatch.firstName}!`)
      }
      nextMatch()
    } catch (err: any) {
      console.error('Error liking user:', err)
      alert('Failed to like user. Please try again.')
    }
  }

  const handlePass = async () => {
    if (!currentMatch) return

    try {
      await matchesService.passUser(currentMatch.id)
      nextMatch()
    } catch (err: any) {
      console.error('Error passing user:', err)
      alert('Failed to pass user. Please try again.')
    }
  }

  const nextMatch = () => {
    if (currentIndex < matches.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      // No more matches, reload
      loadMatches()
      setCurrentIndex(0)
    }
  }

  const currentMatch = matches[currentIndex]

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-600">Finding matches...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 px-4">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={loadMatches}
            className="bg-primary-500 text-white px-6 py-2 rounded-xl hover:bg-primary-600 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  if (!currentMatch) {
    return (
      <div className="min-h-screen bg-neutral-50">
        {/* Header */}
        <div className="bg-white border-b border-neutral-200 px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
                <span className="text-xl">✝️</span>
              </div>
              <h1 className="text-xl font-bold text-neutral-900">FaithSpark</h1>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push('/messages')}
                className="text-neutral-600 hover:text-neutral-900"
              >
                Messages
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
              <button
                onClick={() => authService.logout()}
                className="text-neutral-600 hover:text-neutral-900"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center" style={{ minHeight: 'calc(100vh - 80px)' }}>
          <div className="text-center px-4">
            <p className="text-6xl mb-4">🎉</p>
            <p className="text-neutral-600 mb-6 text-lg">No more matches for now</p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={loadMatches}
                className="bg-primary-500 text-white px-6 py-3 rounded-xl hover:bg-primary-600 transition"
              >
                Refresh
              </button>
              <button
                onClick={() => router.push('/messages')}
                className="bg-white border-2 border-neutral-200 text-neutral-700 px-6 py-3 rounded-xl hover:bg-neutral-50 transition"
              >
                View Messages
              </button>
            </div>
          </div>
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
            <h1 className="text-xl font-bold text-neutral-900">FaithSpark</h1>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push('/messages')}
              className="text-neutral-600 hover:text-neutral-900"
            >
              Messages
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
            <button
              onClick={() => authService.logout()}
              className="text-neutral-600 hover:text-neutral-900"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Match Card */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          {/* Profile Image */}
          <div className="relative h-96 bg-gradient-to-br from-primary-100 to-secondary-100">
            {currentMatch.profileImageUrl ? (
              <img
                src={getImageUrl(currentMatch.profileImageUrl) || ''}
                alt={currentMatch.firstName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-6xl">👤</span>
              </div>
            )}

            {/* Compatibility Badge */}
            {currentMatch.compatibilityScore && (
              <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-full shadow-lg">
                <span className="font-bold text-primary-600">
                  {currentMatch.compatibilityScore}% Match
                </span>
              </div>
            )}
          </div>

          {/* Profile Info */}
          <div className="p-6">
            {/* Name and Age */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-3xl font-bold text-neutral-900">
                  {currentMatch.firstName}, {currentMatch.age}
                </h2>
                <p className="text-neutral-600 flex items-center gap-2">
                  📍 {currentMatch.locationCity}, {currentMatch.locationState}
                  {currentMatch.distanceKm && (
                    <span className="text-neutral-500">• {currentMatch.distanceKm} km away</span>
                  )}
                </p>
              </div>
            </div>

            {/* Faith Info */}
            {(currentMatch.denomination || currentMatch.churchInvolvement) && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-neutral-700 mb-2">Faith</h3>
                <div className="flex flex-wrap gap-2">
                  {currentMatch.denomination && (
                    <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm">
                      {currentMatch.denomination}
                    </span>
                  )}
                  {currentMatch.churchInvolvement && (
                    <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm capitalize">
                      {currentMatch.churchInvolvement} in church
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Bio */}
            {currentMatch.bio && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-neutral-700 mb-2">About</h3>
                <p className="text-neutral-600">{currentMatch.bio}</p>
              </div>
            )}

            {/* Faith Bio */}
            {currentMatch.faithBio && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-neutral-700 mb-2">Faith Journey</h3>
                <p className="text-neutral-600">{currentMatch.faithBio}</p>
              </div>
            )}

            {/* Relationship Intention */}
            {currentMatch.relationshipIntention && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-neutral-700 mb-2">Looking For</h3>
                <p className="text-neutral-600 capitalize">
                  {currentMatch.relationshipIntention.replace('_', ' ')}
                </p>
              </div>
            )}

            {/* Ideal First Date */}
            {currentMatch.idealFirstDate && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-neutral-700 mb-2">Ideal First Date</h3>
                <p className="text-neutral-600">{currentMatch.idealFirstDate}</p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="p-6 pt-0 space-y-3">
            <button
              onClick={() => router.push(`/profile/${currentMatch.id}`)}
              className="w-full bg-white border-2 border-neutral-200 text-neutral-700 py-3 rounded-xl font-medium hover:bg-neutral-50 transition-colors"
            >
              View Full Profile
            </button>
            <div className="flex gap-4">
              <button
                onClick={handlePass}
                className="flex-1 bg-neutral-100 text-neutral-700 py-4 rounded-2xl font-semibold hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
              >
                <span className="text-2xl">✕</span>
                Pass
              </button>
              <button
                onClick={handleLike}
                className="flex-1 bg-primary-500 text-white py-4 rounded-2xl font-semibold hover:bg-primary-600 transition-colors flex items-center justify-center gap-2"
              >
                <span className="text-2xl">❤️</span>
                Like
              </button>
            </div>
          </div>
        </div>

        {/* Match Counter */}
        <div className="text-center mt-6 text-neutral-500">
          {currentIndex + 1} of {matches.length}
        </div>
      </div>
    </div>
  )
}
