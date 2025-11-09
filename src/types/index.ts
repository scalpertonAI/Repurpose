// ==============================================
// ReelRepurpose.ai Type Definitions
// ==============================================

import { Database } from './database.types'

// Database types
export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row']
export type Inserts<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Insert']
export type Updates<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Update']

// Core entity types
export type Profile = Tables<'profiles'>
export type Subscription = Tables<'subscriptions'>
export type SocialConnection = Tables<'social_connections'>
export type Video = Tables<'videos'>
export type Caption = Tables<'captions'>
export type Schedule = Tables<'schedules'>
export type Analytics = Tables<'analytics'>
export type AdminLog = Tables<'admin_logs'>

// Enums
export type SubscriptionPlan = 'free' | 'pro' | 'agency'
export type SubscriptionStatus = 'active' | 'cancelled' | 'expired' | 'trial'
export type Platform = 'instagram' | 'youtube' | 'tiktok' | 'linkedin'
export type VideoStatus = 'uploading' | 'processing' | 'ready' | 'failed'
export type ScheduleStatus = 'pending' | 'processing' | 'published' | 'failed' | 'cancelled'

// Features available per plan
export interface PlanFeatures {
  watermark: boolean
  ai_captions: boolean
  scheduling: boolean
  analytics: boolean
  team_accounts: boolean
}

// Video processing formats
export interface VideoFormats {
  portrait?: string  // 9:16
  square?: string    // 1:1
  landscape?: string // 16:9
}

// AI Caption response
export interface AICaptionResponse {
  instagram: PlatformCaption
  youtube_shorts: PlatformCaption
  tiktok: PlatformCaption
  linkedin: PlatformCaption
}

export interface PlatformCaption {
  caption: string
  hashtags: string[]
  cta: string
}

// Upload response
export interface UploadResponse {
  success: boolean
  videoId?: string
  url?: string
  error?: string
}

// Video processing job
export interface ProcessingJob {
  videoId: string
  originalUrl: string
  status: 'queued' | 'processing' | 'completed' | 'failed'
  progress: number
  error?: string
}

// Social media post
export interface SocialPost {
  platform: Platform
  caption: string
  hashtags: string[]
  videoUrl: string
  thumbnailUrl?: string
  scheduledFor?: Date
}

// API Response wrapper
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[]
  page: number
  pageSize: number
  totalCount: number
  hasMore: boolean
}

// Analytics data
export interface AnalyticsData {
  totalViews: number
  totalLikes: number
  totalComments: number
  totalShares: number
  engagementRate: number
  topVideos: TopVideo[]
  weeklyTrend: TrendData[]
  platformBreakdown: PlatformStats[]
}

export interface TopVideo {
  id: string
  title: string
  views: number
  likes: number
  thumbnail: string
}

export interface TrendData {
  date: string
  views: number
  likes: number
  comments: number
}

export interface PlatformStats {
  platform: Platform
  views: number
  posts: number
  engagement: number
}

// User session
export interface UserSession {
  user: Profile
  subscription: Subscription
  connectedPlatforms: Platform[]
}

// Form types
export interface UploadFormData {
  title: string
  description?: string
  file?: File
  url?: string
}

export interface CaptionFormData {
  platform: Platform
  caption: string
  hashtags: string[]
  cta: string
}

export interface ScheduleFormData {
  platforms: Platform[]
  scheduledFor: Date
}

// Webhook payloads
export interface RazorpayWebhookPayload {
  event: string
  payload: {
    subscription: {
      entity: any
    }
    payment: {
      entity: any
    }
  }
}

// Rate limiting
export interface RateLimitInfo {
  limit: number
  remaining: number
  reset: Date
}

// Error types
export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational = true
  ) {
    super(message)
    Object.setPrototypeOf(this, AppError.prototype)
  }
}

// Platform API credentials
export interface PlatformCredentials {
  accessToken: string
  refreshToken?: string
  expiresAt?: Date
  platformUserId: string
  platformUsername?: string
}

// FFmpeg processing options
export interface FFmpegOptions {
  input: string
  output: string
  format: 'portrait' | 'square' | 'landscape'
  quality?: 'low' | 'medium' | 'high'
  watermark?: boolean
}

// Cron job types
export interface CronJob {
  id: string
  name: string
  schedule: string
  lastRun?: Date
  nextRun: Date
  status: 'active' | 'paused' | 'failed'
}

// Admin dashboard stats
export interface AdminStats {
  totalUsers: number
  totalVideos: number
  proUsers: number
  agencyUsers: number
  totalViews: number
  pendingSchedules: number
  revenue?: {
    total: number
    monthly: number
    currency: string
  }
  recentErrors: ErrorLog[]
}

export interface ErrorLog {
  id: string
  message: string
  stack?: string
  userId?: string
  timestamp: Date
  resolved: boolean
}

// Export all
export * from './database.types'
