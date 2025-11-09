// ==============================================
// API Route: Generate AI Captions
// ==============================================
// POST /api/captions/generate

import { NextApiResponse } from 'next'
import { withAuth, AuthenticatedRequest } from '@/middleware/auth'
import { withFeatureAccess } from '@/middleware/auth'
import { aiRateLimit } from '@/middleware/rateLimit'
import { getServiceSupabase } from '@/lib/supabase'
import { generateCaptions } from '@/lib/ai'

const handler = async (req: AuthenticatedRequest, res: NextApiResponse) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' })
  }

  try {
    const { videoId, title, description, keywords } = req.body

    if (!videoId || !title) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: videoId and title',
      })
    }

    // Verify video belongs to user
    const supabase = getServiceSupabase()
    const { data: video, error: videoError } = await supabase
      .from('videos')
      .select('id, user_id')
      .eq('id', videoId)
      .single()

    if (videoError || !video || video.user_id !== req.user.id) {
      return res.status(404).json({
        success: false,
        error: 'Video not found',
      })
    }

    // Generate captions using AI
    const captions = await generateCaptions(title, description, keywords)

    // Save captions to database
    const captionsToInsert = Object.entries(captions).map(([platform, data]) => ({
      video_id: videoId,
      platform: platform.replace('youtube_shorts', 'youtube'),
      caption: data.caption,
      hashtags: data.hashtags,
      cta: data.cta,
      is_ai_generated: true,
    }))

    const { error: insertError } = await supabase
      .from('captions')
      .upsert(captionsToInsert, {
        onConflict: 'video_id,platform',
      })

    if (insertError) {
      console.error('Error saving captions:', insertError)
      return res.status(500).json({
        success: false,
        error: 'Failed to save captions',
      })
    }

    return res.status(200).json({
      success: true,
      data: captions,
      message: 'Captions generated successfully',
    })
  } catch (error) {
    console.error('Generate captions error:', error)
    return res.status(500).json({
      success: false,
      error: 'Failed to generate captions',
    })
  }
}

export default aiRateLimit(withFeatureAccess('ai_captions')(withAuth(handler)))
