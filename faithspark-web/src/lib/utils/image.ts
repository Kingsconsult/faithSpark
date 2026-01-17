// Helper function to get the full image URL
export function getImageUrl(relativePath: string | null | undefined): string | null {
  if (!relativePath) return null

  // If it's already a full URL, return as is
  if (relativePath.startsWith('http://') || relativePath.startsWith('https://')) {
    return relativePath
  }

  // Construct full URL with backend server
  // The API URL is http://localhost:8080/api, we need just http://localhost:8080
  const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'
  const baseUrl = API_BASE.replace('/api', '')

  // Ensure relativePath starts with /
  const path = relativePath.startsWith('/') ? relativePath : `/${relativePath}`

  const fullUrl = `${baseUrl}${path}`
  console.log('Image URL:', relativePath, '->', fullUrl)
  return fullUrl
}
