// ==============================================
// API Route: Create Schedule
// ==============================================
// POST /api/schedule/create

import { NextApiResponse } from 'next'
import { withAuth, AuthenticatedRequest } from '@/middleware/auth'
import { withFeatureAccess } from '@/middleware/auth'
import { getServiceSupabase } from '@/lib/supabase'
import { Platform } from '@/types'

const handler = async (req: AuthenticatedRequest, res: NextApiResponse) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' })
  }

  try {
    const { videoId, platforms, scheduledFor } = req.body

    if (!videoId || !platforms || !Array.isArray(platforms) || !scheduledFor) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: videoId, platforms, scheduledFor',
      })
    }

    // Verify video belongs to user and has captions
    const supabase = getServiceSupabase()
    const { data: video, error: videoError } = await supabase
      .from('videos')
      .select('id, user_id, status')
      .eq('id', videoId)
      .single()

    if (videoError || !video || video.user_id !== req.user.id) {
      return res.status(404).json({
        success: false,
        error: 'Video not found',
      })
    }

    if (video.status !== 'ready') {
      return res.status(400).json({
        success: false,
        error: 'Video is not ready for publishing',
      })
    }

    // Check if user has connected platforms
    const { data: connections } = await supabase
      .from('social_connections')
      .select('platform')
      .eq('user_id', req.user.id)
      .in('platform', platforms)

    const connectedPlatforms = connections?.map((c) => c.platform) || []
    const missingPlatforms = platforms.filter(
      (p: Platform) => !connectedPlatforms.includes(p)
    )

    if (missingPlatforms.length > 0) {
      return res.status(400).json({
        success: false,
        error: `Please connect these platforms first: ${missingPlatforms.join(', ')}`,
        missingPlatforms,
      })
    }

    // Create schedule entries
    const schedules = platforms.map((platform: Platform) => ({
      video_id: videoId,
      platform,
      scheduled_for: scheduledFor,
      status: 'pending',
    }))

    const { data, error: insertError } = await supabase
      .from('schedules')
      .insert(schedules)
      .select()

    if (insertError) {
      console.error('Error creating schedules:', insertError)
      return res.status(500).json({
        success: false,
        error: 'Failed to create schedules',
      })
    }

    return res.status(200).json({
      success: true,
      data,
      message: 'Schedules created successfully',
    })
  } catch (error) {
    console.error('Create schedule error:', error)
    return res.status(500).json({
      success: false,
      error: 'Internal server error',
    })
  }
}

export default withFeatureAccess('scheduling')(withAuth(handler))
