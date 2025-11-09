# ReelRepurpose.ai 🎬

**Automate your video repurposing workflow across all social platforms**

ReelRepurpose.ai is a SaaS platform that helps content creators save time by automatically repurposing their videos for Instagram, YouTube Shorts, TikTok, and LinkedIn. Upload once, publish everywhere.

---

## 🚀 Features

### Core MVP Features (v1.0)

- **🔐 Authentication**
  - Email/password authentication via Supabase
  - Google OAuth integration
  - Secure user sessions and role-based access

- **📤 Video Upload & Processing**
  - Upload MP4/MOV files or paste video URLs
  - Automatic video conversion to multiple formats:
    - 9:16 (Portrait) - Instagram Reels, TikTok
    - 1:1 (Square) - Instagram Feed
    - 16:9 (Landscape) - YouTube Shorts
  - Automatic thumbnail generation
  - Progress tracking and status updates

- **🤖 AI Caption Generator**
  - Platform-optimized captions using Claude/OpenAI
  - Smart hashtag suggestions
  - Custom CTAs for each platform
  - Editable caption previews

- **🔗 Social Media Integrations**
  - Instagram Graph API (Reels publishing)
  - YouTube Data API (Shorts upload)
  - TikTok API (Video publishing)
  - LinkedIn Video API (Professional content)
  - OAuth account linking

- **⏰ Scheduler**
  - Schedule posts for future dates/times
  - Per-platform scheduling
  - Background job processing
  - Retry logic for failed posts

- **📊 Analytics Dashboard**
  - Cross-platform metrics (views, likes, comments)
  - Top performing videos
  - Weekly engagement trends
  - Platform-wise breakdown

- **💳 Billing (Razorpay)**
  - 3 subscription tiers: Free, Pro, Agency
  - Feature-based access control
  - Webhook integration for payment events
  - Usage tracking and limits

- **👨‍💼 Admin Panel**
  - User management
  - System statistics
  - Revenue tracking
  - Error logs

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14, React 18, TypeScript |
| **Styling** | TailwindCSS |
| **Backend** | Next.js API Routes |
| **Database** | Supabase (PostgreSQL) |
| **Auth** | Supabase Auth |
| **Storage** | Supabase Storage |
| **AI** | Claude API / OpenAI GPT-4 |
| **Video Processing** | FFmpeg (browser-based) |
| **Payments** | Razorpay |
| **Charts** | Chart.js |
| **Deployment** | Vercel / Cloudflare Pages |

---

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager
- **Git** for version control
- A **Supabase** account ([Sign up](https://supabase.com/))
- A **Razorpay** account for payments ([Sign up](https://razorpay.com/))
- API keys for Claude or OpenAI
- Developer accounts for social platforms (optional for testing)

---

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/reelrepurpose-ai.git
cd reelrepurpose-ai
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Set Up Environment Variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

Fill in your environment variables in `.env.local`:

```env
# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=ReelRepurpose.ai

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# AI API (choose one)
ANTHROPIC_API_KEY=your-claude-api-key
# OR
OPENAI_API_KEY=your-openai-api-key

# Razorpay
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=your-razorpay-key-id

# Social Media APIs (optional for MVP testing)
INSTAGRAM_CLIENT_ID=your-instagram-client-id
INSTAGRAM_CLIENT_SECRET=your-instagram-client-secret
YOUTUBE_CLIENT_ID=your-youtube-client-id
YOUTUBE_CLIENT_SECRET=your-youtube-client-secret
TIKTOK_CLIENT_KEY=your-tiktok-client-key
TIKTOK_CLIENT_SECRET=your-tiktok-client-secret
LINKEDIN_CLIENT_ID=your-linkedin-client-id
LINKEDIN_CLIENT_SECRET=your-linkedin-client-secret

# Admin
ADMIN_EMAIL=your-admin-email@example.com
```

### 4. Set Up Supabase Database

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy the contents of `supabase-schema.sql`
4. Paste and run the SQL script

This will create:
- All database tables
- Row Level Security (RLS) policies
- Database functions and triggers
- Indexes for performance

### 5. Set Up Supabase Storage

In your Supabase dashboard:

1. Go to **Storage**
2. Create a new bucket named `videos`
3. Set it to **private** (not public)
4. Configure storage policies (already included in schema)

### 6. Configure Google OAuth (Optional)

For Google sign-in:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable **Google+ API**
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback`
6. Copy Client ID and Secret to `.env.local`

In Supabase Dashboard:
1. Go to **Authentication** → **Providers**
2. Enable **Google** provider
3. Add your Google Client ID and Secret

### 7. Run Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
reelrepurpose-ai/
├── src/
│   ├── components/          # React components
│   │   ├── auth/           # Authentication components
│   │   ├── upload/         # Video upload components
│   │   ├── captions/       # Caption editor components
│   │   ├── schedule/       # Scheduling components
│   │   ├── analytics/      # Analytics & charts
│   │   ├── admin/          # Admin panel components
│   │   ├── common/         # Reusable UI components
│   │   └── layout/         # Layout components
│   ├── pages/              # Next.js pages
│   │   ├── api/           # API routes
│   │   │   ├── auth/      # Authentication endpoints
│   │   │   ├── videos/    # Video management
│   │   │   ├── captions/  # Caption generation
│   │   │   ├── schedule/  # Scheduling endpoints
│   │   │   ├── analytics/ # Analytics endpoints
│   │   │   └── webhooks/  # Payment webhooks
│   │   ├── dashboard/     # User dashboard
│   │   ├── upload/        # Upload page
│   │   ├── analytics/     # Analytics page
│   │   ├── admin/         # Admin panel
│   │   ├── index.tsx      # Landing page
│   │   └── login.tsx      # Login page
│   ├── lib/               # Core utilities
│   │   ├── supabase.ts   # Supabase client
│   │   ├── auth.ts       # Auth helpers
│   │   ├── ffmpeg.ts     # Video processing
│   │   ├── ai.ts         # AI caption generation
│   │   └── apiClient.ts  # API client
│   ├── utils/             # Helper functions
│   │   ├── platformAPI.ts # Social media integrations
│   │   └── formatters.ts  # Formatting utilities
│   ├── middleware/        # API middleware
│   │   ├── auth.ts       # Auth middleware
│   │   └── rateLimit.ts  # Rate limiting
│   ├── types/             # TypeScript types
│   │   ├── index.ts      # Main types
│   │   └── database.types.ts # Supabase types
│   ├── hooks/             # Custom React hooks
│   ├── store/             # State management
│   └── styles/            # Global styles
│       └── globals.css   # TailwindCSS + custom styles
├── public/                # Static assets
│   ├── icons/            # Platform icons
│   └── images/           # Images
├── supabase-schema.sql   # Database schema
├── .env.example          # Environment template
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
├── tailwind.config.ts    # Tailwind config
├── next.config.js        # Next.js config
└── README.md             # This file
```

---

## 🔧 Configuration

### Supabase Setup

1. **Create Project**: [supabase.com/dashboard](https://supabase.com/dashboard)
2. **Get API Keys**: Settings → API → Copy URL and anon key
3. **Run Schema**: SQL Editor → Paste `supabase-schema.sql` → Run
4. **Enable Auth Providers**: Authentication → Providers → Enable Google
5. **Create Storage Bucket**: Storage → New bucket → Name: "videos" → Private

### Razorpay Setup

1. **Create Account**: [dashboard.razorpay.com](https://dashboard.razorpay.com/)
2. **Get Keys**: Settings → API Keys → Generate Test Keys
3. **Webhook**: Settings → Webhooks → Add endpoint: `https://your-domain.com/api/webhooks/razorpay`
4. **Test Mode**: Use test keys during development

### Social Media API Setup

#### Instagram
1. Create Facebook App: [developers.facebook.com](https://developers.facebook.com/)
2. Add Instagram Basic Display product
3. Configure OAuth redirect: `http://localhost:3000/api/auth/instagram/callback`
4. Get Client ID and Secret

#### YouTube
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Enable YouTube Data API v3
3. Create OAuth 2.0 credentials
4. Add redirect URI

#### TikTok
1. Apply for TikTok Developer account: [developers.tiktok.com](https://developers.tiktok.com/)
2. Create an app
3. Request Video Publishing permissions
4. Get Client Key and Secret

#### LinkedIn
1. Create LinkedIn App: [linkedin.com/developers](https://www.linkedin.com/developers/)
2. Request r_liteprofile and w_member_social permissions
3. Get Client ID and Secret

---

## 🧪 Testing

### Manual Testing

1. **Authentication**
   - Sign up with email
   - Sign in with Google
   - Password reset

2. **Video Upload**
   - Upload MP4 file (< 500MB)
   - Check processing status
   - Verify all 3 formats generated

3. **AI Captions**
   - Generate captions for video
   - Edit and customize
   - Verify platform-specific formatting

4. **Scheduling**
   - Connect social accounts
   - Schedule a post
   - Check cron job execution

5. **Analytics**
   - View dashboard
   - Check metrics accuracy
   - Test charts rendering

### Test Credentials

For development, use these test values:

```env
# Test Razorpay Card
Card Number: 4111 1111 1111 1111
CVV: 123
Expiry: Any future date

# Test Admin Account
Email: admin@reelrepurpose.ai
```

---

## 🚀 Deployment

### Deploy to Vercel

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Add Environment Variables**:
   - Go to Vercel Dashboard
   - Project Settings → Environment Variables
   - Add all variables from `.env.local`

5. **Production Domain**:
   - Configure custom domain
   - Update OAuth redirect URIs
   - Update Razorpay webhook URL

### Deploy to Cloudflare Pages

1. Connect your GitHub repository
2. Build command: `npm run build`
3. Output directory: `.next`
4. Add environment variables
5. Deploy

---

## 📊 Database Schema

### Key Tables

- **profiles** - User profiles (extends auth.users)
- **subscriptions** - User subscription plans
- **social_connections** - Connected social media accounts
- **videos** - Uploaded and processed videos
- **captions** - AI-generated and custom captions
- **schedules** - Scheduled posts
- **analytics** - Platform analytics data
- **admin_logs** - Admin activity logs

See `supabase-schema.sql` for complete schema with relationships.

---

## 🔒 Security Best Practices

1. **Environment Variables**: Never commit `.env.local` to git
2. **API Keys**: Rotate keys periodically
3. **RLS Policies**: All tables have Row Level Security enabled
4. **Rate Limiting**: API routes are rate-limited
5. **Input Validation**: All inputs are validated server-side
6. **CORS**: Configured for production domain only
7. **HTTPS**: Always use HTTPS in production
8. **OAuth**: Validate state parameter to prevent CSRF

---

## 🐛 Troubleshooting

### Common Issues

**Issue**: FFmpeg not loading
```
Solution: Ensure you're using HTTPS or localhost
FFmpeg.wasm requires secure context
```

**Issue**: Supabase connection error
```
Solution: Check NEXT_PUBLIC_SUPABASE_URL and keys
Verify project is not paused
```

**Issue**: OAuth redirect failing
```
Solution: Verify redirect URIs match exactly
Include protocol (http/https) and port
```

**Issue**: Video upload failing
```
Solution: Check file size (max 500MB)
Verify storage bucket permissions
Check network connection
```

**Issue**: Rate limit errors
```
Solution: Implement exponential backoff
Check rate limit headers
Upgrade subscription if needed
```

---

## 📝 TODO / Future Features

- [ ] **Advanced Video Editing**: Trim, crop, filters
- [ ] **Templates**: Pre-made caption templates
- [ ] **Multi-language Captions**: AI translation
- [ ] **Bulk Upload**: Upload multiple videos at once
- [ ] **Video Templates**: Intro/outro overlays
- [ ] **Advanced Analytics**: Deeper insights, export to CSV
- [ ] **Team Collaboration**: Multi-user workspaces
- [ ] **White-label**: Custom branding for agencies
- [ ] **API Access**: Public API for integrations
- [ ] **Mobile App**: iOS and Android apps

---

## 📄 License

This project is proprietary software. All rights reserved.

---

## 🤝 Support

- **Documentation**: [docs.reelrepurpose.ai](https://docs.reelrepurpose.ai)
- **Email**: support@reelrepurpose.ai
- **Discord**: [Join our community](https://discord.gg/reelrepurpose)

---

## 👨‍💻 Development Team

Built with ❤️ by the ReelRepurpose.ai team

---

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Supabase for backend infrastructure
- Anthropic/OpenAI for AI capabilities
- FFmpeg.wasm for browser-based video processing
- TailwindCSS for beautiful styling

---

**Ready to repurpose your content? Let's go! 🚀**
