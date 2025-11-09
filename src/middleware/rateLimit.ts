// ==============================================
// Rate Limiting Middleware
// ==============================================

import { NextApiRequest, NextApiResponse } from 'next'
import { RateLimitInfo } from '@/types'

interface RateLimitStore {
  [key: string]: {
    count: number
    resetAt: number
  }
}

const store: RateLimitStore = {}

/**
 * Simple in-memory rate limiter
 * For production, use Redis or a dedicated rate limiting service
 */
export const rateLimit = (
  options: {
    windowMs?: number
    max?: number
    message?: string
  } = {}
) => {
  const {
    windowMs = 60000, // 1 minute
    max = 100, // 100 requests per window
    message = 'Too many requests, please try again later',
  } = options

  return (
    handler: (req: NextApiRequest, res: NextApiResponse) => Promise<void>
  ) => {
    return async (req: NextApiRequest, res: NextApiResponse) => {
      // Get identifier (IP address or user ID)
      const identifier =
        req.headers['x-forwarded-for'] ||
        req.headers['x-real-ip'] ||
        req.socket.remoteAddress ||
        'unknown'

      const key = `${identifier}:${req.url}`
      const now = Date.now()

      // Initialize or reset if window expired
      if (!store[key] || store[key].resetAt < now) {
        store[key] = {
          count: 0,
          resetAt: now + windowMs,
        }
      }

      // Increment counter
      store[key].count++

      // Set rate limit headers
      const remaining = Math.max(0, max - store[key].count)
      const resetAt = new Date(store[key].resetAt)

      res.setHeader('X-RateLimit-Limit', max.toString())
      res.setHeader('X-RateLimit-Remaining', remaining.toString())
      res.setHeader('X-RateLimit-Reset', resetAt.toISOString())

      // Check if limit exceeded
      if (store[key].count > max) {
        res.setHeader('Retry-After', Math.ceil((store[key].resetAt - now) / 1000).toString())
        return res.status(429).json({
          success: false,
          error: message,
          retryAfter: store[key].resetAt,
        })
      }

      return handler(req, res)
    }
  }
}

/**
 * Stricter rate limit for sensitive operations
 */
export const strictRateLimit = rateLimit({
  windowMs: 60000, // 1 minute
  max: 10, // 10 requests per minute
  message: 'Too many requests for this operation, please slow down',
})

/**
 * Rate limit for video uploads
 */
export const uploadRateLimit = rateLimit({
  windowMs: 3600000, // 1 hour
  max: 50, // 50 uploads per hour
  message: 'Upload limit exceeded, please try again later',
})

/**
 * Rate limit for AI caption generation
 */
export const aiRateLimit = rateLimit({
  windowMs: 60000, // 1 minute
  max: 30, // 30 AI requests per minute
  message: 'AI generation limit exceeded, please wait before trying again',
})

/**
 * Clean up expired entries periodically
 */
setInterval(() => {
  const now = Date.now()
  Object.keys(store).forEach((key) => {
    if (store[key].resetAt < now) {
      delete store[key]
    }
  })
}, 60000) // Clean up every minute
