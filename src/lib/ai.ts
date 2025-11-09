// ==============================================
// AI Caption Generator
// ==============================================
// Uses Claude or OpenAI to generate platform-specific captions

import { AICaptionResponse, Platform } from '@/types'

// Choose AI provider based on environment variable
const AI_PROVIDER = process.env.ANTHROPIC_API_KEY ? 'claude' : 'openai'

/**
 * Generate captions for all platforms using AI
 * @param title Video title
 * @param description Video description or transcript
 * @param keywords Optional keywords or tags
 */
export const generateCaptions = async (
  title: string,
  description?: string,
  keywords?: string[]
): Promise<AICaptionResponse> => {
  if (AI_PROVIDER === 'claude') {
    return generateCaptionsWithClaude(title, description, keywords)
  } else {
    return generateCaptionsWithOpenAI(title, description, keywords)
  }
}

/**
 * Generate captions using Claude API
 */
const generateCaptionsWithClaude = async (
  title: string,
  description?: string,
  keywords?: string[]
): Promise<AICaptionResponse> => {
  const apiKey = process.env.ANTHROPIC_API_KEY

  if (!apiKey) {
    throw new Error('Anthropic API key not configured')
  }

  const systemPrompt = `You are an expert short-form content strategist specializing in social media optimization.
Your task is to generate engaging, platform-specific captions and hashtags that maximize engagement and reach.

Key guidelines:
- Instagram: Focus on storytelling, emojis, and lifestyle appeal
- YouTube Shorts: Emphasize curiosity and watch-time retention
- TikTok: Use trending formats, relatable language, and hooks
- LinkedIn: Professional tone, value-driven, thought leadership

Always provide:
1. Engaging caption (platform-optimized length)
2. Relevant hashtags (mix of popular and niche)
3. Clear call-to-action (CTA)

Output must be valid JSON in this exact format:
{
  "instagram": {
    "caption": "...",
    "hashtags": ["#tag1", "#tag2"],
    "cta": "..."
  },
  "youtube_shorts": {
    "caption": "...",
    "hashtags": ["#tag1", "#tag2"],
    "cta": "..."
  },
  "tiktok": {
    "caption": "...",
    "hashtags": ["#tag1", "#tag2"],
    "cta": "..."
  },
  "linkedin": {
    "caption": "...",
    "hashtags": ["#tag1", "#tag2"],
    "cta": "..."
  }
}`

  const userPrompt = `Generate social media captions for this video:

Title: ${title}
${description ? `Description: ${description}` : ''}
${keywords?.length ? `Keywords: ${keywords.join(', ')}` : ''}

Platforms: Instagram, YouTube Shorts, TikTok, LinkedIn

Please provide engaging, platform-specific captions in JSON format.`

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 2000,
        system: systemPrompt,
        messages: [
          {
            role: 'user',
            content: userPrompt,
          },
        ],
      }),
    })

    if (!response.ok) {
      throw new Error(`Claude API error: ${response.statusText}`)
    }

    const data = await response.json()
    const content = data.content[0].text

    // Extract JSON from response
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error('Failed to parse AI response')
    }

    const captions: AICaptionResponse = JSON.parse(jsonMatch[0])
    return captions
  } catch (error) {
    console.error('Error generating captions with Claude:', error)
    throw error
  }
}

/**
 * Generate captions using OpenAI API
 */
const generateCaptionsWithOpenAI = async (
  title: string,
  description?: string,
  keywords?: string[]
): Promise<AICaptionResponse> => {
  const apiKey = process.env.OPENAI_API_KEY

  if (!apiKey) {
    throw new Error('OpenAI API key not configured')
  }

  const systemPrompt = `You are an expert short-form content strategist.
Generate engaging social media captions and hashtags optimized for each platform.
Output must be valid JSON only, no additional text.`

  const userPrompt = `Generate captions for this video:

Title: ${title}
${description ? `Description: ${description}` : ''}
${keywords?.length ? `Keywords: ${keywords.join(', ')}` : ''}

Platforms: Instagram, YouTube Shorts, TikTok, LinkedIn

Format (JSON only):
{
  "instagram": {"caption": "...", "hashtags": ["..."], "cta": "..."},
  "youtube_shorts": {"caption": "...", "hashtags": ["..."], "cta": "..."},
  "tiktok": {"caption": "...", "hashtags": ["..."], "cta": "..."},
  "linkedin": {"caption": "...", "hashtags": ["..."], "cta": "..."}
}`

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4-turbo-preview',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
        response_format: { type: 'json_object' },
      }),
    })

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`)
    }

    const data = await response.json()
    const content = data.choices[0].message.content

    const captions: AICaptionResponse = JSON.parse(content)
    return captions
  } catch (error) {
    console.error('Error generating captions with OpenAI:', error)
    throw error
  }
}

/**
 * Generate caption for a specific platform
 */
export const generatePlatformCaption = async (
  platform: Platform,
  title: string,
  description?: string
) => {
  const allCaptions = await generateCaptions(title, description)
  const platformKey = platform === 'youtube' ? 'youtube_shorts' : platform
  return allCaptions[platformKey as keyof AICaptionResponse]
}

/**
 * Optimize caption based on platform best practices
 */
export const optimizeCaption = (caption: string, platform: Platform): string => {
  switch (platform) {
    case 'instagram':
      // Instagram allows up to 2,200 characters but optimal is ~125-150
      return caption.length > 150 ? caption.substring(0, 147) + '...' : caption

    case 'youtube':
      // YouTube Shorts title limit is 100 characters
      return caption.length > 100 ? caption.substring(0, 97) + '...' : caption

    case 'tiktok':
      // TikTok caption limit is 2,200 but optimal is ~100-150
      return caption.length > 150 ? caption.substring(0, 147) + '...' : caption

    case 'linkedin':
      // LinkedIn allows 3,000 characters but optimal is ~150-200 for max engagement
      return caption.length > 200 ? caption.substring(0, 197) + '...' : caption

    default:
      return caption
  }
}

/**
 * Get trending hashtags for a platform (placeholder - can integrate with trending APIs)
 */
export const getTrendingHashtags = async (
  platform: Platform
): Promise<string[]> => {
  // TODO: Integrate with trending hashtag APIs
  // For now, return platform-specific popular hashtags
  const trendingHashtags: Record<Platform, string[]> = {
    instagram: ['#reels', '#viral', '#trending', '#explore', '#instagood'],
    youtube: ['#shorts', '#viral', '#trending', '#youtube', '#video'],
    tiktok: ['#fyp', '#foryou', '#viral', '#trending', '#tiktok'],
    linkedin: ['#linkedin', '#professional', '#business', '#career', '#growth'],
  }

  return trendingHashtags[platform] || []
}

/**
 * Validate caption against platform requirements
 */
export const validateCaption = (
  caption: string,
  hashtags: string[],
  platform: Platform
): { valid: boolean; errors: string[] } => {
  const errors: string[] = []

  // Platform-specific validation
  switch (platform) {
    case 'instagram':
      if (caption.length > 2200) errors.push('Caption exceeds 2,200 characters')
      if (hashtags.length > 30) errors.push('Too many hashtags (max 30)')
      break

    case 'youtube':
      if (caption.length > 5000) errors.push('Description exceeds 5,000 characters')
      break

    case 'tiktok':
      if (caption.length > 2200) errors.push('Caption exceeds 2,200 characters')
      break

    case 'linkedin':
      if (caption.length > 3000) errors.push('Caption exceeds 3,000 characters')
      break
  }

  // General validation
  if (!caption.trim()) {
    errors.push('Caption cannot be empty')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}
