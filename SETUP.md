# 🚀 ReelRepurpose.ai - Complete Setup Guide

This guide will walk you through setting up ReelRepurpose.ai from scratch to production deployment.

---

## 📑 Table of Contents

1. [Local Development Setup](#local-development-setup)
2. [Supabase Configuration](#supabase-configuration)
3. [API Keys & Integrations](#api-keys--integrations)
4. [Production Deployment](#production-deployment)
5. [Post-Deployment Checklist](#post-deployment-checklist)

---

## 🏠 Local Development Setup

### Step 1: Install Prerequisites

```bash
# Check Node.js version (should be 18.x or higher)
node --version

# Check npm version
npm --version

# Install Vercel CLI (optional, for deployment)
npm install -g vercel
```

### Step 2: Clone and Install

```bash
# Clone repository
git clone https://github.com/your-username/reelrepurpose-ai.git
cd reelrepurpose-ai

# Install dependencies
npm install

# This will install:
# - Next.js 14 and React 18
# - TypeScript
# - TailwindCSS
# - Supabase client libraries
# - FFmpeg for video processing
# - All other dependencies
```

### Step 3: Environment Setup

```bash
# Copy environment template
cp .env.example .env.local

# Open .env.local in your editor
code .env.local  # or nano .env.local
```

**Minimal configuration for local testing:**

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
ANTHROPIC_API_KEY=sk-ant-your-key  # OR OPENAI_API_KEY
```

---

## 🗄️ Supabase Configuration

### Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com/)
2. Click **"New Project"**
3. Fill in:
   - **Name**: ReelRepurpose
   - **Database Password**: (save this securely)
   - **Region**: Choose closest to your users
4. Click **"Create new project"**
5. Wait 2-3 minutes for provisioning

### Step 2: Get API Keys

1. In Supabase Dashboard, go to **Settings** → **API**
2. Copy these values to `.env.local`:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY`

### Step 3: Run Database Schema

1. In Supabase Dashboard, go to **SQL Editor**
2. Click **"New query"**
3. Open `supabase-schema.sql` from your project
4. Copy all content and paste into SQL Editor
5. Click **"Run"** (or press Ctrl/Cmd + Enter)
6. Wait for success message

**What this creates:**
- ✅ All database tables (profiles, videos, captions, etc.)
- ✅ Row Level Security policies
- ✅ Database functions and triggers
- ✅ Indexes for performance
- ✅ Admin views

### Step 4: Configure Storage

1. Go to **Storage** in Supabase Dashboard
2. Click **"Create a new bucket"**
3. Settings:
   - **Name**: `videos`
   - **Public bucket**: ❌ (keep private)
   - **File size limit**: 500 MB
   - **Allowed MIME types**: `video/mp4,video/quicktime,video/x-msvideo`
4. Click **"Create bucket"**

**Storage policies** (already created by schema):
- Users can only access their own videos
- Upload limited to authenticated users

### Step 5: Enable Authentication Providers

1. Go to **Authentication** → **Providers**
2. **Email** should already be enabled
3. For **Google OAuth**:
   - Toggle **"Enabled"**
   - Add Client ID and Secret (from Google Cloud - see below)
   - Click **"Save"**

---

## 🔑 API Keys & Integrations

### Anthropic Claude API

1. Go to [console.anthropic.com](https://console.anthropic.com/)
2. Sign up / Log in
3. Go to **API Keys**
4. Click **"Create Key"**
5. Copy key to `.env.local` → `ANTHROPIC_API_KEY`

**OR use OpenAI:**

1. Go to [platform.openai.com](https://platform.openai.com/)
2. Navigate to **API keys**
3. Create new secret key
4. Copy to `.env.local` → `OPENAI_API_KEY`

### Razorpay Payment Gateway

1. Go to [dashboard.razorpay.com](https://dashboard.razorpay.com/)
2. Sign up for account
3. **Test Mode** (for development):
   - Settings → API Keys → **Test Mode**
   - Copy **Key ID** → `NEXT_PUBLIC_RAZORPAY_KEY_ID`
   - Copy **Key Secret** → `RAZORPAY_KEY_SECRET`

4. **Webhooks**:
   - Settings → Webhooks
   - Add URL: `https://your-domain.com/api/webhooks/razorpay`
   - Events to subscribe:
     - `subscription.authenticated`
     - `subscription.activated`
     - `subscription.cancelled`
     - `payment.failed`
   - Copy **Webhook Secret** → `RAZORPAY_WEBHOOK_SECRET`

### Google Cloud (for OAuth + YouTube)

1. Go to [console.cloud.google.com](https://console.cloud.google.com/)
2. Create new project: **"ReelRepurpose"**
3. Enable APIs:
   - **Google+ API** (for OAuth)
   - **YouTube Data API v3** (for uploads)

4. **Create OAuth Credentials**:
   - APIs & Services → Credentials
   - Create Credentials → OAuth 2.0 Client ID
   - Application type: **Web application**
   - Authorized redirect URIs:
     - `http://localhost:3000/api/auth/callback` (dev)
     - `https://your-domain.com/api/auth/callback` (prod)
   - Copy **Client ID** and **Client Secret**

5. Add to `.env.local`:
   ```env
   YOUTUBE_CLIENT_ID=your-client-id.apps.googleusercontent.com
   YOUTUBE_CLIENT_SECRET=your-secret
   GOOGLE_CLIENT_ID=same-as-youtube
   GOOGLE_CLIENT_SECRET=same-as-youtube
   ```

### Instagram Graph API

1. Go to [developers.facebook.com](https://developers.facebook.com/)
2. Create app: **"ReelRepurpose"**
3. Add product: **"Instagram Basic Display"**
4. Configure:
   - Valid OAuth Redirect URIs: `http://localhost:3000/api/auth/instagram/callback`
   - Deauthorize Callback URL: `https://your-domain.com/api/auth/instagram/deauthorize`
5. Copy **Instagram App ID** and **App Secret** to `.env.local`

### TikTok Developer Platform

1. Go to [developers.tiktok.com](https://developers.tiktok.com/)
2. Apply for developer account (may take 1-2 days)
3. Create app
4. Request **Video Publishing** permission
5. Add redirect URI: `http://localhost:3000/api/auth/tiktok/callback`
6. Copy **Client Key** and **Client Secret**

### LinkedIn API

1. Go to [linkedin.com/developers](https://www.linkedin.com/developers/)
2. Create app: **"ReelRepurpose"**
3. Request **r_liteprofile** and **w_member_social** permissions
4. OAuth 2.0 settings:
   - Redirect URLs: `http://localhost:3000/api/auth/linkedin/callback`
5. Copy **Client ID** and **Client Secret**

---

## 🚀 Production Deployment

### Option 1: Deploy to Vercel (Recommended)

#### Via GitHub (Easiest)

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com/)
   - Click **"Import Project"**
   - Select your GitHub repository
   - Framework: **Next.js** (auto-detected)
   - Click **"Deploy"**

3. **Add Environment Variables**:
   - In Vercel dashboard → Project → Settings → Environment Variables
   - Add ALL variables from `.env.local`
   - **Important**: Update `NEXT_PUBLIC_APP_URL` to your Vercel domain
   - Click **"Save"**

4. **Redeploy**:
   - Trigger a new deployment to apply env variables

#### Via CLI

```bash
# Login to Vercel
vercel login

# Deploy
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name: reelrepurpose-ai
# - Directory: ./
# - Override settings? No

# Add environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL
# Repeat for all env variables

# Deploy to production
vercel --prod
```

### Option 2: Deploy to Cloudflare Pages

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy via Dashboard**:
   - Go to [dash.cloudflare.com](https://dash.cloudflare.com/)
   - Pages → Create a project
   - Connect your GitHub repository
   - Build settings:
     - **Build command**: `npm run build`
     - **Build output directory**: `.next`
     - **Root directory**: `/`
   - Add environment variables
   - Click **"Save and Deploy"**

### Post-Deployment Steps

1. **Update OAuth Redirect URIs**:
   - Google Cloud Console: Add `https://your-domain.com/api/auth/callback`
   - Facebook/Instagram: Add production redirect URI
   - TikTok: Add production redirect URI
   - LinkedIn: Add production redirect URI

2. **Update Razorpay Webhook**:
   - Dashboard → Webhooks
   - Edit endpoint: `https://your-domain.com/api/webhooks/razorpay`

3. **Update Supabase Auth**:
   - Supabase Dashboard → Authentication → URL Configuration
   - Site URL: `https://your-domain.com`
   - Redirect URLs: `https://your-domain.com/**`

4. **Test Production**:
   - Sign up with new account
   - Upload test video
   - Generate captions
   - Schedule a post
   - Check analytics

---

## ✅ Post-Deployment Checklist

### Essential

- [ ] All environment variables configured
- [ ] Database schema migrated
- [ ] Storage bucket created
- [ ] OAuth providers enabled
- [ ] SSL/HTTPS enabled
- [ ] Custom domain configured (optional)
- [ ] Test user signup flow
- [ ] Test video upload
- [ ] Test AI caption generation
- [ ] Test social media connections
- [ ] Verify Razorpay test payment

### Recommended

- [ ] Set up error monitoring (Sentry)
- [ ] Configure analytics (Vercel Analytics)
- [ ] Set up uptime monitoring
- [ ] Create backup strategy for database
- [ ] Document API endpoints
- [ ] Set up staging environment
- [ ] Configure CDN for video delivery
- [ ] Enable database backups in Supabase

### Optional

- [ ] Custom email templates for Supabase Auth
- [ ] Configure custom SMTP for transactional emails
- [ ] Set up logging service (Logtail, Papertrail)
- [ ] Configure rate limiting with Redis
- [ ] Set up CI/CD pipeline
- [ ] Add E2E tests (Playwright)

---

## 🐛 Troubleshooting Deployment

### Build Errors

**Error: Module not found**
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

**Error: Environment variable not defined**
```bash
# Verify all NEXT_PUBLIC_ variables are set in Vercel
# Redeploy after adding variables
```

### Database Connection Issues

**Error: Could not connect to Supabase**
```
✅ Check NEXT_PUBLIC_SUPABASE_URL format
✅ Verify project is not paused (free tier limitation)
✅ Check API keys are correct
✅ Verify RLS policies are not too restrictive
```

### OAuth Redirect Issues

**Error: redirect_uri_mismatch**
```
✅ Ensure redirect URI matches EXACTLY (including http/https)
✅ Check for trailing slashes
✅ Verify OAuth app is in production mode (not development)
```

### FFmpeg Loading Issues

**Error: FFmpeg failed to load**
```
✅ Ensure site is served over HTTPS or localhost
✅ Check browser compatibility (modern browsers only)
✅ Verify CORS headers allow wasm files
```

---

## 📞 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review logs in Vercel Dashboard
3. Check Supabase logs (Dashboard → Logs)
4. Join our Discord for community support
5. Email: support@reelrepurpose.ai

---

## 🎉 You're All Set!

Your ReelRepurpose.ai instance should now be live!

**Next steps:**
1. Create your first admin account
2. Test all features
3. Switch Razorpay to live mode
4. Launch! 🚀

---

**Happy Repurposing! 🎬**
