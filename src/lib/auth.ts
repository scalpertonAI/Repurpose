// ==============================================
// Authentication Utilities
// ==============================================

import { supabase } from './supabase'
import { Profile, Subscription } from '@/types'

// Sign up with email and password
export const signUpWithEmail = async (
  email: string,
  password: string,
  fullName?: string
) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`,
    },
  })

  if (error) {
    throw new Error(error.message)
  }

  return data
}

// Sign in with email and password
export const signInWithEmail = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    throw new Error(error.message)
  }

  return data
}

// Sign in with Google OAuth
export const signInWithGoogle = async () => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`,
      queryParams: {
        access_type: 'offline',
        prompt: 'consent',
      },
    },
  })

  if (error) {
    throw new Error(error.message)
  }

  return data
}

// Reset password
export const resetPassword = async (email: string) => {
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/reset-password`,
  })

  if (error) {
    throw new Error(error.message)
  }

  return data
}

// Update password
export const updatePassword = async (newPassword: string) => {
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword,
  })

  if (error) {
    throw new Error(error.message)
  }

  return data
}

// Get user profile
export const getUserProfile = async (userId: string): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) {
    console.error('Error fetching profile:', error)
    return null
  }

  return data
}

// Get user subscription
export const getUserSubscription = async (
  userId: string
): Promise<Subscription | null> => {
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (error) {
    console.error('Error fetching subscription:', error)
    return null
  }

  return data
}

// Update user profile
export const updateUserProfile = async (
  userId: string,
  updates: Partial<Profile>
) => {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single()

  if (error) {
    throw new Error(error.message)
  }

  return data
}

// Check if user has feature access
export const hasFeatureAccess = async (
  userId: string,
  feature: keyof Subscription['features']
): Promise<boolean> => {
  const subscription = await getUserSubscription(userId)

  if (!subscription) {
    return false
  }

  const features = subscription.features as any
  return features[feature] ?? false
}

// Check if user can upload more videos
export const canUploadVideo = async (userId: string): Promise<boolean> => {
  const subscription = await getUserSubscription(userId)

  if (!subscription) {
    return false
  }

  // Unlimited for pro and agency plans
  if (subscription.plan === 'pro' || subscription.plan === 'agency') {
    return true
  }

  // Check limit for free plan
  return subscription.videos_used_this_month < subscription.video_limit
}

// Increment video usage count
export const incrementVideoUsage = async (userId: string) => {
  const { error } = await supabase.rpc('increment_video_usage', {
    p_user_id: userId,
  })

  if (error) {
    console.error('Error incrementing video usage:', error)
  }
}

// Session management hook
export const useAuth = () => {
  // This will be implemented in hooks/useAuth.ts
  // Placeholder for type consistency
  return null
}
