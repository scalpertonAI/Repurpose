// ==============================================
// Supabase Database Types
// ==============================================
// Auto-generated types from Supabase schema
// To regenerate: npx supabase gen types typescript --project-id your-project-ref > src/types/database.types.ts

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          is_admin: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          is_admin?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          is_admin?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string
          plan: 'free' | 'pro' | 'agency'
          status: 'active' | 'cancelled' | 'expired' | 'trial'
          razorpay_subscription_id: string | null
          razorpay_customer_id: string | null
          current_period_start: string | null
          current_period_end: string | null
          videos_used_this_month: number
          video_limit: number
          features: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          plan: 'free' | 'pro' | 'agency'
          status?: 'active' | 'cancelled' | 'expired' | 'trial'
          razorpay_subscription_id?: string | null
          razorpay_customer_id?: string | null
          current_period_start?: string | null
          current_period_end?: string | null
          videos_used_this_month?: number
          video_limit?: number
          features?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          plan?: 'free' | 'pro' | 'agency'
          status?: 'active' | 'cancelled' | 'expired' | 'trial'
          razorpay_subscription_id?: string | null
          razorpay_customer_id?: string | null
          current_period_start?: string | null
          current_period_end?: string | null
          videos_used_this_month?: number
          video_limit?: number
          features?: Json
          created_at?: string
          updated_at?: string
        }
      }
      social_connections: {
        Row: {
          id: string
          user_id: string
          platform: 'instagram' | 'youtube' | 'tiktok' | 'linkedin'
          platform_user_id: string
          platform_username: string | null
          access_token: string
          refresh_token: string | null
          token_expires_at: string | null
          is_active: boolean
          metadata: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          platform: 'instagram' | 'youtube' | 'tiktok' | 'linkedin'
          platform_user_id: string
          platform_username?: string | null
          access_token: string
          refresh_token?: string | null
          token_expires_at?: string | null
          is_active?: boolean
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          platform?: 'instagram' | 'youtube' | 'tiktok' | 'linkedin'
          platform_user_id?: string
          platform_username?: string | null
          access_token?: string
          refresh_token?: string | null
          token_expires_at?: string | null
          is_active?: boolean
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
      }
      videos: {
        Row: {
          id: string
          user_id: string
          title: string
          description: string | null
          original_url: string
          original_filename: string | null
          file_size: number | null
          duration: number | null
          thumbnail_url: string | null
          portrait_url: string | null
          square_url: string | null
          landscape_url: string | null
          status: 'uploading' | 'processing' | 'ready' | 'failed'
          processing_progress: number
          error_message: string | null
          metadata: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          description?: string | null
          original_url: string
          original_filename?: string | null
          file_size?: number | null
          duration?: number | null
          thumbnail_url?: string | null
          portrait_url?: string | null
          square_url?: string | null
          landscape_url?: string | null
          status?: 'uploading' | 'processing' | 'ready' | 'failed'
          processing_progress?: number
          error_message?: string | null
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          description?: string | null
          original_url?: string
          original_filename?: string | null
          file_size?: number | null
          duration?: number | null
          thumbnail_url?: string | null
          portrait_url?: string | null
          square_url?: string | null
          landscape_url?: string | null
          status?: 'uploading' | 'processing' | 'ready' | 'failed'
          processing_progress?: number
          error_message?: string | null
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
      }
      captions: {
        Row: {
          id: string
          video_id: string
          platform: 'instagram' | 'youtube' | 'tiktok' | 'linkedin'
          caption: string
          hashtags: string[]
          cta: string | null
          is_ai_generated: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          video_id: string
          platform: 'instagram' | 'youtube' | 'tiktok' | 'linkedin'
          caption: string
          hashtags?: string[]
          cta?: string | null
          is_ai_generated?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          video_id?: string
          platform?: 'instagram' | 'youtube' | 'tiktok' | 'linkedin'
          caption?: string
          hashtags?: string[]
          cta?: string | null
          is_ai_generated?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      schedules: {
        Row: {
          id: string
          video_id: string
          platform: 'instagram' | 'youtube' | 'tiktok' | 'linkedin'
          scheduled_for: string
          status: 'pending' | 'processing' | 'published' | 'failed' | 'cancelled'
          published_at: string | null
          platform_post_id: string | null
          error_message: string | null
          retry_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          video_id: string
          platform: 'instagram' | 'youtube' | 'tiktok' | 'linkedin'
          scheduled_for: string
          status?: 'pending' | 'processing' | 'published' | 'failed' | 'cancelled'
          published_at?: string | null
          platform_post_id?: string | null
          error_message?: string | null
          retry_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          video_id?: string
          platform?: 'instagram' | 'youtube' | 'tiktok' | 'linkedin'
          scheduled_for?: string
          status?: 'pending' | 'processing' | 'published' | 'failed' | 'cancelled'
          published_at?: string | null
          platform_post_id?: string | null
          error_message?: string | null
          retry_count?: number
          created_at?: string
          updated_at?: string
        }
      }
      analytics: {
        Row: {
          id: string
          video_id: string
          platform: 'instagram' | 'youtube' | 'tiktok' | 'linkedin'
          platform_post_id: string
          views: number
          likes: number
          comments: number
          shares: number
          saves: number
          reach: number
          engagement_rate: number
          fetched_at: string
          raw_data: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          video_id: string
          platform: 'instagram' | 'youtube' | 'tiktok' | 'linkedin'
          platform_post_id: string
          views?: number
          likes?: number
          comments?: number
          shares?: number
          saves?: number
          reach?: number
          engagement_rate?: number
          fetched_at?: string
          raw_data?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          video_id?: string
          platform?: 'instagram' | 'youtube' | 'tiktok' | 'linkedin'
          platform_post_id?: string
          views?: number
          likes?: number
          comments?: number
          shares?: number
          saves?: number
          reach?: number
          engagement_rate?: number
          fetched_at?: string
          raw_data?: Json
          created_at?: string
          updated_at?: string
        }
      }
      admin_logs: {
        Row: {
          id: string
          admin_id: string | null
          action: string
          resource_type: string | null
          resource_id: string | null
          details: Json
          ip_address: string | null
          user_agent: string | null
          created_at: string
        }
        Insert: {
          id?: string
          admin_id?: string | null
          action: string
          resource_type?: string | null
          resource_id?: string | null
          details?: Json
          ip_address?: string | null
          user_agent?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          admin_id?: string | null
          action?: string
          resource_type?: string | null
          resource_id?: string | null
          details?: Json
          ip_address?: string | null
          user_agent?: string | null
          created_at?: string
        }
      }
    }
    Views: {
      admin_stats: {
        Row: {
          total_users: number | null
          total_videos: number | null
          pro_users: number | null
          agency_users: number | null
          total_views: number | null
          pending_schedules: number | null
        }
      }
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
