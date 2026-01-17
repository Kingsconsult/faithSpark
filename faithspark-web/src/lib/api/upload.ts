import { apiClient } from './client'

export interface UploadResponse {
  imageUrl: string
}

export const uploadService = {
  uploadProfileImage: async (file: File) => {
    const formData = new FormData()
    formData.append('file', file)

    const response = await apiClient.post<{
      success: boolean
      data: UploadResponse
      message: string
    }>('/upload/profile-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    return response.data
  },
}
