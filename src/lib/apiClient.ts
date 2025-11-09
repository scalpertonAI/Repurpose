// ==============================================
// API Client Utilities
// ==============================================

import axios, { AxiosError, AxiosRequestConfig } from 'axios'
import { ApiResponse } from '@/types'

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: '/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('supabase.auth.token')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Handle common errors
    if (error.response) {
      const status = error.response.status

      switch (status) {
        case 401:
          // Unauthorized - redirect to login
          if (typeof window !== 'undefined') {
            window.location.href = '/login'
          }
          break
        case 403:
          // Forbidden
          console.error('Access forbidden')
          break
        case 429:
          // Rate limit exceeded
          console.error('Rate limit exceeded. Please try again later.')
          break
        case 500:
          // Server error
          console.error('Server error. Please try again later.')
          break
      }
    }

    return Promise.reject(error)
  }
)

/**
 * Generic API request wrapper
 */
export const apiRequest = async <T = any>(
  config: AxiosRequestConfig
): Promise<ApiResponse<T>> => {
  try {
    const response = await apiClient.request<ApiResponse<T>>(config)
    return response.data
  } catch (error) {
    const axiosError = error as AxiosError<ApiResponse>

    return {
      success: false,
      error: axiosError.response?.data?.error || axiosError.message || 'An error occurred',
    }
  }
}

/**
 * GET request
 */
export const get = async <T = any>(url: string, config?: AxiosRequestConfig) => {
  return apiRequest<T>({ ...config, method: 'GET', url })
}

/**
 * POST request
 */
export const post = async <T = any>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig
) => {
  return apiRequest<T>({ ...config, method: 'POST', url, data })
}

/**
 * PUT request
 */
export const put = async <T = any>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig
) => {
  return apiRequest<T>({ ...config, method: 'PUT', url, data })
}

/**
 * DELETE request
 */
export const del = async <T = any>(url: string, config?: AxiosRequestConfig) => {
  return apiRequest<T>({ ...config, method: 'DELETE', url })
}

/**
 * Upload file with progress tracking
 */
export const uploadFile = async (
  url: string,
  file: File,
  onProgress?: (progress: number) => void
): Promise<ApiResponse> => {
  const formData = new FormData()
  formData.append('file', file)

  return apiRequest({
    method: 'POST',
    url,
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      if (onProgress && progressEvent.total) {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        )
        onProgress(percentCompleted)
      }
    },
  })
}

export default apiClient
