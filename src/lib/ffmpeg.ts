// ==============================================
// FFmpeg Video Processing Utilities
// ==============================================
// Handles video conversion to multiple formats

import { FFmpeg } from '@ffmpeg/ffmpeg'
import { fetchFile, toBlobURL } from '@ffmpeg/util'

let ffmpeg: FFmpeg | null = null

// Initialize FFmpeg instance
export const loadFFmpeg = async (): Promise<FFmpeg> => {
  if (ffmpeg) return ffmpeg

  ffmpeg = new FFmpeg()

  // Load FFmpeg from CDN
  const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd'

  await ffmpeg.load({
    coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
    wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
  })

  return ffmpeg
}

// Convert video to portrait format (9:16)
export const convertToPortrait = async (
  inputFile: File,
  watermark = false
): Promise<Blob> => {
  const ffmpegInstance = await loadFFmpeg()

  // Write input file to FFmpeg virtual file system
  await ffmpegInstance.writeFile('input.mp4', await fetchFile(inputFile))

  // FFmpeg command for 9:16 conversion
  const command = [
    '-i', 'input.mp4',
    '-vf', 'scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920',
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '23',
    '-c:a', 'aac',
    '-b:a', '128k',
    '-movflags', '+faststart',
  ]

  // Add watermark if needed (TODO: implement watermark logic)
  if (watermark) {
    // Watermark implementation will be added based on subscription plan
  }

  command.push('output_portrait.mp4')

  await ffmpegInstance.exec(command)

  // Read the output file
  const data = await ffmpegInstance.readFile('output_portrait.mp4')

  // Clean up
  await ffmpegInstance.deleteFile('input.mp4')
  await ffmpegInstance.deleteFile('output_portrait.mp4')

  return new Blob([data], { type: 'video/mp4' })
}

// Convert video to square format (1:1)
export const convertToSquare = async (
  inputFile: File,
  watermark = false
): Promise<Blob> => {
  const ffmpegInstance = await loadFFmpeg()

  await ffmpegInstance.writeFile('input.mp4', await fetchFile(inputFile))

  const command = [
    '-i', 'input.mp4',
    '-vf', 'scale=1080:1080:force_original_aspect_ratio=increase,crop=1080:1080',
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '23',
    '-c:a', 'aac',
    '-b:a', '128k',
    '-movflags', '+faststart',
    'output_square.mp4',
  ]

  await ffmpegInstance.exec(command)

  const data = await ffmpegInstance.readFile('output_square.mp4')

  await ffmpegInstance.deleteFile('input.mp4')
  await ffmpegInstance.deleteFile('output_square.mp4')

  return new Blob([data], { type: 'video/mp4' })
}

// Convert video to landscape format (16:9)
export const convertToLandscape = async (
  inputFile: File,
  watermark = false
): Promise<Blob> => {
  const ffmpegInstance = await loadFFmpeg()

  await ffmpegInstance.writeFile('input.mp4', await fetchFile(inputFile))

  const command = [
    '-i', 'input.mp4',
    '-vf', 'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080',
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '23',
    '-c:a', 'aac',
    '-b:a', '128k',
    '-movflags', '+faststart',
    'output_landscape.mp4',
  ]

  await ffmpegInstance.exec(command)

  const data = await ffmpegInstance.readFile('output_landscape.mp4')

  await ffmpegInstance.deleteFile('input.mp4')
  await ffmpegInstance.deleteFile('output_landscape.mp4')

  return new Blob([data], { type: 'video/mp4' })
}

// Generate video thumbnail
export const generateThumbnail = async (inputFile: File): Promise<Blob> => {
  const ffmpegInstance = await loadFFmpeg()

  await ffmpegInstance.writeFile('input.mp4', await fetchFile(inputFile))

  // Extract frame at 1 second
  await ffmpegInstance.exec([
    '-i', 'input.mp4',
    '-ss', '00:00:01',
    '-vframes', '1',
    '-vf', 'scale=640:360',
    'thumbnail.jpg',
  ])

  const data = await ffmpegInstance.readFile('thumbnail.jpg')

  await ffmpegInstance.deleteFile('input.mp4')
  await ffmpegInstance.deleteFile('thumbnail.jpg')

  return new Blob([data], { type: 'image/jpeg' })
}

// Get video metadata
export const getVideoMetadata = async (file: File): Promise<{
  duration: number
  width: number
  height: number
  size: number
}> => {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video')
    video.preload = 'metadata'

    video.onloadedmetadata = () => {
      window.URL.revokeObjectURL(video.src)
      resolve({
        duration: video.duration,
        width: video.videoWidth,
        height: video.videoHeight,
        size: file.size,
      })
    }

    video.onerror = () => {
      reject(new Error('Failed to load video metadata'))
    }

    video.src = URL.createObjectURL(file)
  })
}

// Process video to all formats
export const processVideoAllFormats = async (
  file: File,
  watermark = false,
  onProgress?: (format: string, progress: number) => void
): Promise<{
  portrait: Blob
  square: Blob
  landscape: Blob
  thumbnail: Blob
  metadata: any
}> => {
  // Get metadata first
  const metadata = await getVideoMetadata(file)

  // Process in parallel for better performance
  onProgress?.('portrait', 0)
  const portraitPromise = convertToPortrait(file, watermark)

  onProgress?.('square', 0)
  const squarePromise = convertToSquare(file, watermark)

  onProgress?.('landscape', 0)
  const landscapePromise = convertToLandscape(file, watermark)

  onProgress?.('thumbnail', 0)
  const thumbnailPromise = generateThumbnail(file)

  const [portrait, square, landscape, thumbnail] = await Promise.all([
    portraitPromise,
    squarePromise,
    landscapePromise,
    thumbnailPromise,
  ])

  onProgress?.('complete', 100)

  return {
    portrait,
    square,
    landscape,
    thumbnail,
    metadata,
  }
}

// Validate video file
export const validateVideoFile = (file: File): { valid: boolean; error?: string } => {
  const MAX_SIZE = 500 * 1024 * 1024 // 500MB
  const ALLOWED_TYPES = ['video/mp4', 'video/quicktime', 'video/x-msvideo']

  if (!ALLOWED_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: 'Invalid file type. Please upload MP4, MOV, or AVI files.',
    }
  }

  if (file.size > MAX_SIZE) {
    return {
      valid: false,
      error: 'File size too large. Maximum size is 500MB.',
    }
  }

  return { valid: true }
}
