'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { profileService } from '@/lib/api/profile'

interface Interest {
  id: string
  name: string
  icon: string
  category: string
}

const INTERESTS: Interest[] = [
  { id: '1', name: 'Bible Study', icon: '📖', category: 'faith' },
  { id: '2', name: 'Worship Music', icon: '🎵', category: 'faith' },
  { id: '3', name: 'Prayer', icon: '🙏', category: 'faith' },
  { id: '4', name: 'Missions', icon: '✈️', category: 'faith' },
  { id: '5', name: 'Volunteering', icon: '🤝', category: 'service' },
  { id: '6', name: 'Community Service', icon: '❤️', category: 'service' },
  { id: '7', name: 'Hiking', icon: '⛰️', category: 'outdoor' },
  { id: '8', name: 'Camping', icon: '⛺', category: 'outdoor' },
  { id: '9', name: 'Sports', icon: '⚽', category: 'fitness' },
  { id: '10', name: 'Gym', icon: '💪', category: 'fitness' },
  { id: '11', name: 'Reading', icon: '📚', category: 'hobbies' },
  { id: '12', name: 'Cooking', icon: '🍳', category: 'hobbies' },
  { id: '13', name: 'Photography', icon: '📷', category: 'creative' },
  { id: '14', name: 'Art & Painting', icon: '🎨', category: 'creative' },
  { id: '15', name: 'Music', icon: '🎸', category: 'creative' },
  { id: '16', name: 'Coffee Lover', icon: '☕', category: 'lifestyle' },
  { id: '17', name: 'Foodie', icon: '🍕', category: 'lifestyle' },
  { id: '18', name: 'Travel', icon: '🌍', category: 'lifestyle' },
]

const VALUES = [
  { id: 'faith', label: 'Faith', icon: '✝️', description: 'Living by Christian principles' },
  { id: 'service', label: 'Service', icon: '🤝', description: 'Helping others and community' },
  { id: 'family', label: 'Family', icon: '👨‍👩‍👧‍👦', description: 'Family-oriented values' },
  { id: 'growth', label: 'Growth', icon: '🌱', description: 'Personal and spiritual development' },
  { id: 'integrity', label: 'Integrity', icon: '💎', description: 'Honesty and authenticity' },
  { id: 'compassion', label: 'Compassion', icon: '💛', description: 'Kindness and empathy' },
  { id: 'community', label: 'Community', icon: '🏘️', description: 'Being part of fellowship' },
  { id: 'purpose', label: 'Purpose', icon: '🎯', description: 'Living with intention' },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    denomination: '',
    churchInvolvement: '',
    selectedInterests: [] as string[],
    selectedValues: [] as string[],
    relationshipIntention: '',
    idealFirstDate: '',
    preferredAgeMin: 18,
    preferredAgeMax: 35,
    maxDistance: 50,
  })
  const [isLoading, setIsLoading] = useState(false)

  const totalSteps = 5

  const toggleInterest = (interestId: string) => {
    setFormData(prev => ({
      ...prev,
      selectedInterests: prev.selectedInterests.includes(interestId)
        ? prev.selectedInterests.filter(id => id !== interestId)
        : [...prev.selectedInterests, interestId]
    }))
  }

  const toggleValue = (valueId: string) => {
    setFormData(prev => ({
      ...prev,
      selectedValues: prev.selectedValues.includes(valueId)
        ? prev.selectedValues.filter(id => id !== valueId)
        : [...prev.selectedValues, valueId]
    }))
  }

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = async () => {
    setIsLoading(true)
    try {
      // Save onboarding data to profile
      await profileService.updateProfile({
        denomination: formData.denomination || undefined,
        churchInvolvement: formData.churchInvolvement || undefined,
        relationshipIntention: formData.relationshipIntention || undefined,
        idealFirstDate: formData.idealFirstDate || undefined,
      })
      router.push('/matches')
    } catch (error) {
      console.error('Onboarding error:', error)
      alert('Failed to save onboarding data. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 px-4 py-8">
      <div className="max-w-3xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-neutral-600">
              Step {currentStep} of {totalSteps}
            </span>
            <span className="text-sm font-medium text-primary-600">
              {Math.round((currentStep / totalSteps) * 100)}% Complete
            </span>
          </div>
          <div className="h-2 bg-neutral-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 transition-all duration-500 ease-out"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          {/* Step 1: Faith Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">🙏</div>
                <h2 className="text-3xl font-bold text-neutral-900 mb-2">
                  Tell Us About Your Faith
                </h2>
                <p className="text-neutral-600">
                  Help us connect you with like-minded believers
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-3">
                  Denomination (Optional)
                </label>
                <select
                  value={formData.denomination}
                  onChange={(e) => setFormData({ ...formData, denomination: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
                >
                  <option value="">Select denomination</option>
                  <option value="baptist">Baptist</option>
                  <option value="catholic">Catholic</option>
                  <option value="pentecostal">Pentecostal</option>
                  <option value="methodist">Methodist</option>
                  <option value="presbyterian">Presbyterian</option>
                  <option value="non-denominational">Non-Denominational</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-3">
                  Church Involvement
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['active', 'occasional', 'exploring'].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setFormData({ ...formData, churchInvolvement: level })}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        formData.churchInvolvement === level
                          ? 'border-primary-500 bg-primary-50 shadow-md'
                          : 'border-neutral-200 hover:border-primary-200'
                      }`}
                    >
                      <div className="text-2xl mb-2">
                        {level === 'active' ? '🔥' : level === 'occasional' ? '⭐' : '🌱'}
                      </div>
                      <div className="font-semibold capitalize text-sm">{level}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Interests */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">✨</div>
                <h2 className="text-3xl font-bold text-neutral-900 mb-2">
                  What Are You Into?
                </h2>
                <p className="text-neutral-600">
                  Select at least 3 interests (the more the better!)
                </p>
                <p className="text-primary-600 font-medium mt-2">
                  {formData.selectedInterests.length} selected
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {INTERESTS.map((interest) => (
                  <button
                    key={interest.id}
                    type="button"
                    onClick={() => toggleInterest(interest.id)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      formData.selectedInterests.includes(interest.id)
                        ? 'border-primary-500 bg-gradient-to-br from-primary-50 to-secondary-50 shadow-lg scale-105'
                        : 'border-neutral-200 hover:border-primary-300 hover:shadow-md'
                    }`}
                  >
                    <div className="text-3xl mb-2">{interest.icon}</div>
                    <div className="font-medium text-sm text-center">{interest.name}</div>
                    {formData.selectedInterests.includes(interest.id) && (
                      <div className="text-primary-500 text-xl mt-1">✓</div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Values */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">💎</div>
                <h2 className="text-3xl font-bold text-neutral-900 mb-2">
                  What Matters Most?
                </h2>
                <p className="text-neutral-600">
                  Choose your core values (select 3-5)
                </p>
                <p className="text-secondary-600 font-medium mt-2">
                  {formData.selectedValues.length} selected
                </p>
              </div>

              <div className="space-y-3">
                {VALUES.map((value) => (
                  <button
                    key={value.id}
                    type="button"
                    onClick={() => toggleValue(value.id)}
                    className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${
                      formData.selectedValues.includes(value.id)
                        ? 'border-secondary-500 bg-gradient-to-r from-secondary-50 to-primary-50 shadow-lg'
                        : 'border-neutral-200 hover:border-secondary-300 hover:shadow-md'
                    }`}
                  >
                    <div className="text-4xl">{value.icon}</div>
                    <div className="flex-1 text-left">
                      <div className="font-semibold text-lg">{value.label}</div>
                      <div className="text-sm text-neutral-600">{value.description}</div>
                    </div>
                    {formData.selectedValues.includes(value.id) && (
                      <div className="text-secondary-500 text-2xl">✓</div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Relationship Goals */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">💫</div>
                <h2 className="text-3xl font-bold text-neutral-900 mb-2">
                  What Are You Looking For?
                </h2>
                <p className="text-neutral-600">
                  Tell us about your relationship intentions
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-3">
                  Relationship Intention
                </label>
                <div className="space-y-3">
                  {[
                    { value: 'friendship', label: 'Friendship', icon: '🤗', desc: 'Building meaningful friendships' },
                    { value: 'courtship', label: 'Courtship', icon: '💝', desc: 'Intentional dating with purpose' },
                    { value: 'serious_relationship', label: 'Serious Relationship', icon: '💍', desc: 'Looking for long-term commitment' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, relationshipIntention: option.value })}
                      className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${
                        formData.relationshipIntention === option.value
                          ? 'border-primary-500 bg-primary-50 shadow-lg'
                          : 'border-neutral-200 hover:border-primary-300'
                      }`}
                    >
                      <div className="text-3xl">{option.icon}</div>
                      <div className="flex-1 text-left">
                        <div className="font-semibold">{option.label}</div>
                        <div className="text-sm text-neutral-600">{option.desc}</div>
                      </div>
                      {formData.relationshipIntention === option.value && (
                        <div className="text-primary-500 text-xl">●</div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-3">
                  Ideal First Date
                </label>
                <select
                  value={formData.idealFirstDate}
                  onChange={(e) => setFormData({ ...formData, idealFirstDate: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
                >
                  <option value="">Select an option</option>
                  <option value="coffee">☕ Coffee Chat</option>
                  <option value="church_event">⛪ Church Event</option>
                  <option value="bible_study">📖 Bible Study</option>
                  <option value="volunteering">🤝 Volunteering Together</option>
                  <option value="outdoor_walk">🚶 Outdoor Walk</option>
                  <option value="group_activity">👥 Group Activity</option>
                  <option value="dinner">🍽️ Dinner</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 5: Preferences */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">🎯</div>
                <h2 className="text-3xl font-bold text-neutral-900 mb-2">
                  Set Your Preferences
                </h2>
                <p className="text-neutral-600">
                  Help us find your perfect matches
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-3">
                  Age Range: {formData.preferredAgeMin} - {formData.preferredAgeMax}
                </label>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="18"
                    max="100"
                    value={formData.preferredAgeMin}
                    onChange={(e) => setFormData({ ...formData, preferredAgeMin: parseInt(e.target.value) })}
                    className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
                  />
                  <input
                    type="range"
                    min="18"
                    max="100"
                    value={formData.preferredAgeMax}
                    onChange={(e) => setFormData({ ...formData, preferredAgeMax: parseInt(e.target.value) })}
                    className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-3">
                  Maximum Distance: {formData.maxDistance} km
                </label>
                <input
                  type="range"
                  min="5"
                  max="500"
                  step="5"
                  value={formData.maxDistance}
                  onChange={(e) => setFormData({ ...formData, maxDistance: parseInt(e.target.value) })}
                  className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-secondary-500"
                />
                <div className="flex justify-between text-xs text-neutral-500 mt-1">
                  <span>5 km</span>
                  <span>500 km</span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-primary-50 to-secondary-50 p-6 rounded-xl border-2 border-primary-200">
                <div className="flex items-start gap-3">
                  <div className="text-3xl">🎉</div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Almost There!</h3>
                    <p className="text-sm text-neutral-600">
                      You're all set to start making meaningful connections based on shared faith and values.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-8">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="flex-1 px-6 py-3 bg-neutral-100 text-neutral-700 rounded-xl font-semibold hover:bg-neutral-200 transition-colors"
              >
                Back
              </button>
            )}
            {currentStep < totalSteps ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={
                  (currentStep === 1 && !formData.churchInvolvement) ||
                  (currentStep === 2 && formData.selectedInterests.length < 3) ||
                  (currentStep === 3 && formData.selectedValues.length < 3) ||
                  (currentStep === 4 && (!formData.relationshipIntention || !formData.idealFirstDate))
                }
                className="flex-1 px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
              </button>
            ) : (
              <button
                type="button"
                onClick={handleComplete}
                disabled={isLoading}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50"
              >
                {isLoading ? 'Completing...' : 'Complete Setup 🎉'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
