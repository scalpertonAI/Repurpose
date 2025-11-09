// ==============================================
// API Route: Video Upload
// ==============================================
// POST /api/videos/upload
// Handles video file upload and creates database entry

import { NextApiRequest, NextApiResponse } from 'next'
import { withAuth, AuthenticatedRequest } from '@/middleware/auth'
import { uploadRateLimit } from '@/middleware/rateLimit'
import { getServiceSupabase } from '@/lib/supabase'
import { canUploadVideo } from '@/lib/auth'
import formidable from 'formidable'
import fs from 'fs'

export const config = {
  api: {
    bodyParser: false, // Disable body parser for file uploads
  },
}

const handler = async (req: AuthenticatedRequest, res: NextApiResponse) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' })
  }

  try {
    const userId = req.user.id

    // Check if user can upload more videos
    const canUpload = await canUploadVideo(userId)
    if (!canUpload) {
      return res.status(403).json({
        success: false,
        error: 'Video upload limit reached. Please upgrade your plan.',
      })
    }

    // Parse form data
    const form = formidable({
      maxFileSize: 500 * 1024 * 1024, // 500MB
      keepExtensions: true,
    })

    const [fields, files] = await new Promise<[formidable.Fields, formidable.Files]>(
      (resolve, reject) => {
        form.parse(req, (err, fields, files) => {
          if (err) reject(err)
          else resolve([fields, files])
        })
      }
    )

    const videoFile = Array.isArray(files.file) ? files.file[0] : files.file
    if (!videoFile) {
      return res.status(400).json({
        success: false,
        error: 'No video file provided',
      })
    }

    const title = Array.isArray(fields.title) ? fields.title[0] : fields.title || 'Untitled Video'
    const description = Array.isArray(fields.description) ? fields.description[0] : fields.description

    // Upload to Supabase Storage
    const supabase = getServiceSupabase()
    const fileExt = videoFile.originalFilename?.split('.').pop()
    const fileName = `${userId}/${Date.now()}.${fileExt}`

    const fileBuffer = fs.readFileSync(videoFile.filepath)

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('videos')
      .upload(fileName, fileBuffer, {
        contentType: videoFile.mimetype || 'video/mp4',
        upsert: false,
      })

    if (uploadError) {
      console.error('Upload error:', uploadError)
      return res.status(500).json({
        success: false,
        error: 'Failed to upload video',
      })
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from('videos')
      .getPublicUrl(fileName)

    // Create video record in database
    const { data: video, error: dbError } = await supabase
      .from('videos')
      .insert({
        user_id: userId,
        title,
        description,
        original_url: urlData.publicUrl,
        original_filename: videoFile.originalFilename || 'unknown',
        file_size: videoFile.size,
        status: 'uploading',
      })
      .select()
      .single()

    if (dbError) {
      console.error('Database error:', dbError)
      return res.status(500).json({
        success: false,
        error: 'Failed to create video record',
      })
    }

    // Clean up temp file
    fs.unlinkSync(videoFile.filepath)

    // TODO: Trigger background processing job
    // This would normally be done via a queue or serverless function

    return res.status(200).json({
      success: true,
      data: {
        videoId: video.id,
        url: urlData.publicUrl,
      },
      message: 'Video uploaded successfully',
    })
  } catch (error) {
    console.error('Upload handler error:', error)
    return res.status(500).json({
      success: false,
      error: 'Internal server error',
    })
  }
}

export default uploadRateLimit(withAuth(handler))
