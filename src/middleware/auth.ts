// ==============================================
// Authentication Middleware
// ==============================================

import { NextApiRequest, NextApiResponse } from 'next'
import { supabase, getServiceSupabase } from '@/lib/supabase'

export interface AuthenticatedRequest extends NextApiRequest {
  user: {
    id: string
    email: string
    isAdmin: boolean
  }
}

/**
 * Middleware to verify authentication
 */
export const withAuth = (
  handler: (req: AuthenticatedRequest, res: NextApiResponse) => Promise<void>
) => {
  return async (req: NextApiRequest, res: NextApiResponse) => {
    try {
      // Get token from authorization header
      const authHeader = req.headers.authorization
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
          success: false,
          error: 'Missing or invalid authorization header',
        })
      }

      const token = authHeader.substring(7)

      // Verify token with Supabase
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser(token)

      if (error || !user) {
        return res.status(401).json({
          success: false,
          error: 'Invalid or expired token',
        })
      }

      // Get user profile to check admin status
      const serviceSupabase = getServiceSupabase()
      const { data: profile } = await serviceSupabase
        .from('profiles')
        .select('is_admin')
        .eq('id', user.id)
        .single()

      // Attach user to request
      ;(req as AuthenticatedRequest).user = {
        id: user.id,
        email: user.email!,
        isAdmin: profile?.is_admin ?? false,
      }

      return handler(req as AuthenticatedRequest, res)
    } catch (error) {
      console.error('Auth middleware error:', error)
      return res.status(500).json({
        success: false,
        error: 'Internal server error',
      })
    }
  }
}

/**
 * Middleware to verify admin access
 */
export const withAdmin = (
  handler: (req: AuthenticatedRequest, res: NextApiResponse) => Promise<void>
) => {
  return withAuth(async (req: AuthenticatedRequest, res: NextApiResponse) => {
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        error: 'Admin access required',
      })
    }

    return handler(req, res)
  })
}

/**
 * Middleware to verify feature access based on subscription
 */
export const withFeatureAccess = (feature: string) => {
  return (
    handler: (req: AuthenticatedRequest, res: NextApiResponse) => Promise<void>
  ) => {
    return withAuth(async (req: AuthenticatedRequest, res: NextApiResponse) => {
      const serviceSupabase = getServiceSupabase()

      // Get user subscription
      const { data: subscription } = await serviceSupabase
        .from('subscriptions')
        .select('features')
        .eq('user_id', req.user.id)
        .single()

      if (!subscription) {
        return res.status(403).json({
          success: false,
          error: 'No active subscription found',
        })
      }

      const features = subscription.features as any
      if (!features[feature]) {
        return res.status(403).json({
          success: false,
          error: `This feature requires a subscription upgrade`,
          feature,
        })
      }

      return handler(req, res)
    })
  }
}
