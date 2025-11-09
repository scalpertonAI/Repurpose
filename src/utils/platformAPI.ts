// ==============================================
// Social Media Platform API Integrations
// ==============================================
// Handles OAuth and posting to Instagram, YouTube, TikTok, LinkedIn

import axios from 'axios'
import { Platform, PlatformCredentials, SocialPost } from '@/types'

// ==============================================
// INSTAGRAM GRAPH API
// ==============================================

/**
 * Get Instagram OAuth URL
 */
export const getInstagramOAuthUrl = (state: string): string => {
  const clientId = process.env.INSTAGRAM_CLIENT_ID
  const redirectUri = process.env.INSTAGRAM_REDIRECT_URI

  return `https://api.instagram.com/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&scope=user_profile,user_media&response_type=code&state=${state}`
}

/**
 * Exchange Instagram code for access token
 */
export const getInstagramAccessToken = async (
  code: string
): Promise<PlatformCredentials> => {
  const clientId = process.env.INSTAGRAM_CLIENT_ID
  const clientSecret = process.env.INSTAGRAM_CLIENT_SECRET
  const redirectUri = process.env.INSTAGRAM_REDIRECT_URI

  const response = await axios.post('https://api.instagram.com/oauth/access_token', {
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: 'authorization_code',
    redirect_uri: redirectUri,
    code,
  })

  // Exchange short-lived token for long-lived token
  const longLivedResponse = await axios.get(
    `https://graph.instagram.com/access_token?grant_type=ig_exchange_token&client_secret=${clientSecret}&access_token=${response.data.access_token}`
  )

  return {
    accessToken: longLivedResponse.data.access_token,
    platformUserId: response.data.user_id,
    expiresAt: new Date(Date.now() + longLivedResponse.data.expires_in * 1000),
  }
}

/**
 * Post Reel to Instagram
 */
export const postToInstagram = async (
  post: SocialPost,
  credentials: PlatformCredentials
): Promise<string> => {
  const { accessToken, platformUserId } = credentials

  // Step 1: Create media container
  const containerResponse = await axios.post(
    `https://graph.instagram.com/v18.0/${platformUserId}/media`,
    {
      media_type: 'REELS',
      video_url: post.videoUrl,
      caption: `${post.caption}\n\n${post.hashtags.join(' ')}`,
      cover_url: post.thumbnailUrl,
      share_to_feed: true,
    },
    {
      params: { access_token: accessToken },
    }
  )

  const containerId = containerResponse.data.id

  // Step 2: Publish the container
  const publishResponse = await axios.post(
    `https://graph.instagram.com/v18.0/${platformUserId}/media_publish`,
    {
      creation_id: containerId,
    },
    {
      params: { access_token: accessToken },
    }
  )

  return publishResponse.data.id
}

// ==============================================
// YOUTUBE DATA API
// ==============================================

/**
 * Get YouTube OAuth URL
 */
export const getYouTubeOAuthUrl = (state: string): string => {
  const clientId = process.env.YOUTUBE_CLIENT_ID
  const redirectUri = process.env.YOUTUBE_REDIRECT_URI
  const scope = 'https://www.googleapis.com/auth/youtube.upload'

  return `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}&access_type=offline&state=${state}&prompt=consent`
}

/**
 * Exchange YouTube code for access token
 */
export const getYouTubeAccessToken = async (
  code: string
): Promise<PlatformCredentials> => {
  const clientId = process.env.YOUTUBE_CLIENT_ID
  const clientSecret = process.env.YOUTUBE_CLIENT_SECRET
  const redirectUri = process.env.YOUTUBE_REDIRECT_URI

  const response = await axios.post('https://oauth2.googleapis.com/token', {
    client_id: clientId,
    client_secret: clientSecret,
    code,
    grant_type: 'authorization_code',
    redirect_uri: redirectUri,
  })

  return {
    accessToken: response.data.access_token,
    refreshToken: response.data.refresh_token,
    expiresAt: new Date(Date.now() + response.data.expires_in * 1000),
    platformUserId: '', // Will be fetched separately
  }
}

/**
 * Refresh YouTube access token
 */
export const refreshYouTubeToken = async (
  refreshToken: string
): Promise<{ accessToken: string; expiresAt: Date }> => {
  const clientId = process.env.YOUTUBE_CLIENT_ID
  const clientSecret = process.env.YOUTUBE_CLIENT_SECRET

  const response = await axios.post('https://oauth2.googleapis.com/token', {
    client_id: clientId,
    client_secret: clientSecret,
    refresh_token: refreshToken,
    grant_type: 'refresh_token',
  })

  return {
    accessToken: response.data.access_token,
    expiresAt: new Date(Date.now() + response.data.expires_in * 1000),
  }
}

/**
 * Upload Short to YouTube
 */
export const postToYouTube = async (
  post: SocialPost,
  credentials: PlatformCredentials
): Promise<string> => {
  const { accessToken } = credentials

  // Note: This is a simplified version. Actual implementation requires multipart upload
  const response = await axios.post(
    'https://www.googleapis.com/upload/youtube/v3/videos?uploadType=multipart&part=snippet,status',
    {
      snippet: {
        title: post.caption.substring(0, 100),
        description: `${post.caption}\n\n${post.hashtags.join(' ')}`,
        tags: post.hashtags.map((h) => h.replace('#', '')),
        categoryId: '22', // People & Blogs
      },
      status: {
        privacyStatus: 'public',
        selfDeclaredMadeForKids: false,
      },
    },
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    }
  )

  return response.data.id
}

// ==============================================
// TIKTOK API
// ==============================================

/**
 * Get TikTok OAuth URL
 */
export const getTikTokOAuthUrl = (state: string): string => {
  const clientKey = process.env.TIKTOK_CLIENT_KEY
  const redirectUri = process.env.TIKTOK_REDIRECT_URI
  const scope = 'user.info.basic,video.publish'

  return `https://www.tiktok.com/v2/auth/authorize?client_key=${clientKey}&scope=${scope}&response_type=code&redirect_uri=${redirectUri}&state=${state}`
}

/**
 * Exchange TikTok code for access token
 */
export const getTikTokAccessToken = async (
  code: string
): Promise<PlatformCredentials> => {
  const clientKey = process.env.TIKTOK_CLIENT_KEY
  const clientSecret = process.env.TIKTOK_CLIENT_SECRET
  const redirectUri = process.env.TIKTOK_REDIRECT_URI

  const response = await axios.post('https://open.tiktokapis.com/v2/oauth/token/', {
    client_key: clientKey,
    client_secret: clientSecret,
    code,
    grant_type: 'authorization_code',
    redirect_uri: redirectUri,
  })

  return {
    accessToken: response.data.access_token,
    refreshToken: response.data.refresh_token,
    expiresAt: new Date(Date.now() + response.data.expires_in * 1000),
    platformUserId: response.data.open_id,
  }
}

/**
 * Post video to TikTok
 */
export const postToTikTok = async (
  post: SocialPost,
  credentials: PlatformCredentials
): Promise<string> => {
  const { accessToken } = credentials

  // Step 1: Initialize upload
  const initResponse = await axios.post(
    'https://open.tiktokapis.com/v2/post/publish/video/init/',
    {
      post_info: {
        title: post.caption,
        privacy_level: 'PUBLIC_TO_EVERYONE',
        disable_duet: false,
        disable_comment: false,
        disable_stitch: false,
        video_cover_timestamp_ms: 1000,
      },
      source_info: {
        source: 'FILE_UPLOAD',
        video_size: 0, // TODO: Get actual video size
        chunk_size: 10000000,
        total_chunk_count: 1,
      },
    },
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    }
  )

  // Step 2: Upload video chunks (simplified)
  // TODO: Implement actual chunked upload

  return initResponse.data.publish_id
}

// ==============================================
// LINKEDIN API
// ==============================================

/**
 * Get LinkedIn OAuth URL
 */
export const getLinkedInOAuthUrl = (state: string): string => {
  const clientId = process.env.LINKEDIN_CLIENT_ID
  const redirectUri = process.env.LINKEDIN_REDIRECT_URI
  const scope = 'w_member_social'

  return `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}&state=${state}&scope=${scope}`
}

/**
 * Exchange LinkedIn code for access token
 */
export const getLinkedInAccessToken = async (
  code: string
): Promise<PlatformCredentials> => {
  const clientId = process.env.LINKEDIN_CLIENT_ID
  const clientSecret = process.env.LINKEDIN_CLIENT_SECRET
  const redirectUri = process.env.LINKEDIN_REDIRECT_URI

  const response = await axios.post(
    'https://www.linkedin.com/oauth/v2/accessToken',
    new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      client_id: clientId!,
      client_secret: clientSecret!,
      redirect_uri: redirectUri!,
    }),
    {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    }
  )

  return {
    accessToken: response.data.access_token,
    expiresAt: new Date(Date.now() + response.data.expires_in * 1000),
    platformUserId: '', // Will be fetched separately
  }
}

/**
 * Post video to LinkedIn
 */
export const postToLinkedIn = async (
  post: SocialPost,
  credentials: PlatformCredentials
): Promise<string> => {
  const { accessToken, platformUserId } = credentials

  // Step 1: Register upload
  const registerResponse = await axios.post(
    'https://api.linkedin.com/v2/assets?action=registerUpload',
    {
      registerUploadRequest: {
        recipes: ['urn:li:digitalmediaRecipe:feedshare-video'],
        owner: `urn:li:person:${platformUserId}`,
        serviceRelationships: [
          {
            relationshipType: 'OWNER',
            identifier: 'urn:li:userGeneratedContent',
          },
        ],
      },
    },
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    }
  )

  const uploadUrl = registerResponse.data.value.uploadMechanism[
    'com.linkedin.digitalmedia.uploading.MediaUploadHttpRequest'
  ].uploadUrl
  const asset = registerResponse.data.value.asset

  // Step 2: Upload video (simplified)
  // TODO: Implement actual video upload

  // Step 3: Create post
  const postResponse = await axios.post(
    'https://api.linkedin.com/v2/ugcPosts',
    {
      author: `urn:li:person:${platformUserId}`,
      lifecycleState: 'PUBLISHED',
      specificContent: {
        'com.linkedin.ugc.ShareContent': {
          shareCommentary: {
            text: `${post.caption}\n\n${post.hashtags.join(' ')}`,
          },
          shareMediaCategory: 'VIDEO',
          media: [
            {
              status: 'READY',
              media: asset,
            },
          ],
        },
      },
      visibility: {
        'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC',
      },
    },
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    }
  )

  return postResponse.data.id
}

// ==============================================
// GENERIC PLATFORM FUNCTIONS
// ==============================================

/**
 * Get OAuth URL for any platform
 */
export const getPlatformOAuthUrl = (platform: Platform, state: string): string => {
  switch (platform) {
    case 'instagram':
      return getInstagramOAuthUrl(state)
    case 'youtube':
      return getYouTubeOAuthUrl(state)
    case 'tiktok':
      return getTikTokOAuthUrl(state)
    case 'linkedin':
      return getLinkedInOAuthUrl(state)
    default:
      throw new Error(`Unsupported platform: ${platform}`)
  }
}

/**
 * Exchange code for access token for any platform
 */
export const getPlatformAccessToken = async (
  platform: Platform,
  code: string
): Promise<PlatformCredentials> => {
  switch (platform) {
    case 'instagram':
      return getInstagramAccessToken(code)
    case 'youtube':
      return getYouTubeAccessToken(code)
    case 'tiktok':
      return getTikTokAccessToken(code)
    case 'linkedin':
      return getLinkedInAccessToken(code)
    default:
      throw new Error(`Unsupported platform: ${platform}`)
  }
}

/**
 * Post to any platform
 */
export const postToPlatform = async (
  platform: Platform,
  post: SocialPost,
  credentials: PlatformCredentials
): Promise<string> => {
  switch (platform) {
    case 'instagram':
      return postToInstagram(post, credentials)
    case 'youtube':
      return postToYouTube(post, credentials)
    case 'tiktok':
      return postToTikTok(post, credentials)
    case 'linkedin':
      return postToLinkedIn(post, credentials)
    default:
      throw new Error(`Unsupported platform: ${platform}`)
  }
}

/**
 * Fetch analytics from platform
 * TODO: Implement platform-specific analytics fetching
 */
export const fetchPlatformAnalytics = async (
  platform: Platform,
  postId: string,
  credentials: PlatformCredentials
): Promise<any> => {
  // Placeholder for analytics fetching
  // Each platform has different endpoints and metrics
  return {}
}
