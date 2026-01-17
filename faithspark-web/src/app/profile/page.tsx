'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { profileService, UpdateProfileRequest } from '@/lib/api/profile'
import { authService, User } from '@/lib/api/auth'
import { uploadService } from '@/lib/api/upload'
import { getImageUrl } from '@/lib/utils/image'

export default function ProfilePage() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [profile, setProfile] = useState<User | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState<UpdateProfileRequest>({})

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push('/login')
      return
    }

    loadProfile()
  }, [])

  const loadProfile = async () => {
    try {
      setIsLoading(true)
      const response = await profileService.getProfile()
      if (response.success) {
        setProfile(response.data)
        setFormData({
          firstName: response.data.firstName,
          age: response.data.age,
          locationCity: response.data.locationCity || '',
          locationState: response.data.locationState || '',
          denomination: response.data.denomination || '',
          churchInvolvement: response.data.churchInvolvement || '',
          faithBio: response.data.faithBio || '',
          bio: response.data.bio || '',
          relationshipIntention: response.data.relationshipIntention || '',
          idealFirstDate: response.data.idealFirstDate || '',
        })
      }
    } catch (err: any) {
      console.error('Error loading profile:', err)
      setError('Failed to load profile')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    setError(null)

    try {
      const response = await profileService.updateProfile(formData)
      if (response.success) {
        setProfile(response.data)
        setIsEditing(false)
      }
    } catch (err: any) {
      console.error('Error updating profile:', err)
      setError(err.response?.data?.error?.message || 'Failed to update profile')
    } finally {
      setIsSaving(false)
    }
  }

  const handleCancel = () => {
    if (profile) {
      setFormData({
        firstName: profile.firstName,
        age: profile.age,
        locationCity: profile.locationCity || '',
        locationState: profile.locationState || '',
        denomination: profile.denomination || '',
        churchInvolvement: profile.churchInvolvement || '',
        faithBio: profile.faithBio || '',
        bio: profile.bio || '',
        relationshipIntention: profile.relationshipIntention || '',
        idealFirstDate: profile.idealFirstDate || '',
      })
    }
    setIsEditing(false)
    setError(null)
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      setError('Please upload a valid image file (JPG, PNG, GIF, or WebP)')
      return
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5MB')
      return
    }

    setIsUploading(true)
    setError(null)

    try {
      const response = await uploadService.uploadProfileImage(file)
      if (response.success) {
        // Reload profile to get updated image
        await loadProfile()
      }
    } catch (err: any) {
      console.error('Error uploading image:', err)
      setError(err.response?.data?.error?.message || 'Failed to upload image')
    } finally {
      setIsUploading(false)
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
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

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
              <span className="text-xl">✝️</span>
            </div>
            <h1 className="text-xl font-bold text-neutral-900">Profile</h1>
          </div>
          <div className="flex items-center gap-4">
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
              onClick={() => router.push('/events')}
              className="text-neutral-600 hover:text-neutral-900"
            >
              Events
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

      {/* Profile Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6">
            {error}
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Profile Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
                  {profile?.profileImageUrl ? (
                    <img
                      src={getImageUrl(profile.profileImageUrl) || ''}
                      alt={profile.firstName}
                      className="w-24 h-24 rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-5xl">👤</span>
                  )}
                </div>
                {/* Upload Button */}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="absolute bottom-0 right-0 w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center hover:bg-primary-600 transition disabled:opacity-50 shadow-lg"
                  title="Upload profile image"
                >
                  {isUploading ? '⏳' : '📷'}
                </button>
                {/* Hidden File Input */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-neutral-900">
                  {profile?.firstName}, {profile?.age}
                </h2>
                <p className="text-neutral-600">
                  {profile?.locationCity}, {profile?.locationState}
                </p>
              </div>
            </div>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-primary-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-600 transition"
              >
                Edit Profile
              </button>
            )}
          </div>

          {/* Profile Form */}
          <div className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  value={formData.firstName || ''}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none disabled:bg-neutral-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Age
                </label>
                <input
                  type="number"
                  value={formData.age || ''}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none disabled:bg-neutral-50"
                />
              </div>
            </div>

            {/* Location */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  City
                </label>
                <input
                  type="text"
                  value={formData.locationCity || ''}
                  onChange={(e) => setFormData({ ...formData, locationCity: e.target.value })}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none disabled:bg-neutral-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  State
                </label>
                <input
                  type="text"
                  value={formData.locationState || ''}
                  onChange={(e) => setFormData({ ...formData, locationState: e.target.value })}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none disabled:bg-neutral-50"
                />
              </div>
            </div>

            {/* Faith Info */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Denomination
                </label>
                <input
                  type="text"
                  value={formData.denomination || ''}
                  onChange={(e) => setFormData({ ...formData, denomination: e.target.value })}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none disabled:bg-neutral-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Church Involvement
                </label>
                <select
                  value={formData.churchInvolvement || ''}
                  onChange={(e) => setFormData({ ...formData, churchInvolvement: e.target.value })}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none disabled:bg-neutral-50"
                >
                  <option value="">Select</option>
                  <option value="active">Active</option>
                  <option value="occasional">Occasional</option>
                  <option value="exploring">Exploring</option>
                </select>
              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Bio
              </label>
              <textarea
                value={formData.bio || ''}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                disabled={!isEditing}
                rows={3}
                className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none disabled:bg-neutral-50 resize-none"
              />
            </div>

            {/* Faith Bio */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Faith Journey
              </label>
              <textarea
                value={formData.faithBio || ''}
                onChange={(e) => setFormData({ ...formData, faithBio: e.target.value })}
                disabled={!isEditing}
                rows={3}
                className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none disabled:bg-neutral-50 resize-none"
              />
            </div>

            {/* Relationship Info */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Looking For
                </label>
                <select
                  value={formData.relationshipIntention || ''}
                  onChange={(e) => setFormData({ ...formData, relationshipIntention: e.target.value })}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none disabled:bg-neutral-50"
                >
                  <option value="">Select</option>
                  <option value="friendship">Friendship</option>
                  <option value="courtship">Courtship</option>
                  <option value="serious_relationship">Serious Relationship</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Ideal First Date
                </label>
                <input
                  type="text"
                  value={formData.idealFirstDate || ''}
                  onChange={(e) => setFormData({ ...formData, idealFirstDate: e.target.value })}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none disabled:bg-neutral-50"
                />
              </div>
            </div>

            {/* Action Buttons */}
            {isEditing && (
              <div className="flex gap-4 pt-4">
                <button
                  onClick={handleCancel}
                  disabled={isSaving}
                  className="flex-1 bg-neutral-100 text-neutral-700 py-3 rounded-xl font-semibold hover:bg-neutral-200 transition disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="flex-1 bg-primary-500 text-white py-3 rounded-xl font-semibold hover:bg-primary-600 transition disabled:opacity-50"
                >
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
