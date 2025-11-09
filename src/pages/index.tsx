// ==============================================
// Landing Page
// ==============================================

import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { Video, Zap, TrendingUp, DollarSign } from 'lucide-react'

export default function Home() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (session) {
        router.push('/dashboard')
      } else {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [router])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Header */}
      <header className="fixed w-full bg-white bg-opacity-90 backdrop-blur-lg border-b border-gray-200 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Video className="w-8 h-8 text-primary-600" />
            <span className="text-xl font-bold text-gradient">ReelRepurpose.ai</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login" className="btn btn-ghost">
              Log In
            </Link>
            <Link href="/login" className="btn btn-primary">
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
            Repurpose Your Videos
            <br />
            <span className="text-gradient">Across All Platforms</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Upload once, publish everywhere. Automatically resize, caption, and schedule your
            videos for Instagram, YouTube Shorts, TikTok, and LinkedIn.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login" className="btn btn-primary text-lg px-8 py-3">
              Start Free Trial
            </Link>
            <button className="btn btn-outline text-lg px-8 py-3">
              Watch Demo
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Free plan available • No credit card required
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Everything You Need to Scale Your Content
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Video className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Auto-Resize</h3>
              <p className="text-gray-600">
                Automatically convert your videos to 9:16, 1:1, and 16:9 formats for all platforms
              </p>
            </div>
            <div className="card text-center">
              <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-secondary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">AI Captions</h3>
              <p className="text-gray-600">
                Generate platform-optimized captions and hashtags with AI in seconds
              </p>
            </div>
            <div className="card text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Schedule & Analytics</h3>
              <p className="text-gray-600">
                Schedule posts and track performance across all your connected platforms
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Simple, Transparent Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Free Plan */}
            <div className="card">
              <h3 className="text-xl font-semibold mb-2">Free</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">₹0</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-gray-600">
                  <span className="text-green-600 mr-2">✓</span>
                  5 videos/month
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="text-green-600 mr-2">✓</span>
                  Watermark included
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="text-green-600 mr-2">✓</span>
                  Basic resizing
                </li>
              </ul>
              <Link href="/login" className="btn btn-outline w-full">
                Get Started
              </Link>
            </div>

            {/* Pro Plan */}
            <div className="card border-2 border-primary-500 relative">
              <div className="absolute top-0 right-0 bg-primary-500 text-white text-xs px-3 py-1 rounded-bl-lg rounded-tr-lg">
                Popular
              </div>
              <h3 className="text-xl font-semibold mb-2">Pro</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">₹999</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-gray-600">
                  <span className="text-green-600 mr-2">✓</span>
                  Unlimited videos
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="text-green-600 mr-2">✓</span>
                  No watermark
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="text-green-600 mr-2">✓</span>
                  AI captions
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="text-green-600 mr-2">✓</span>
                  Scheduling
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="text-green-600 mr-2">✓</span>
                  Analytics
                </li>
              </ul>
              <Link href="/login" className="btn btn-primary w-full">
                Start Free Trial
              </Link>
            </div>

            {/* Agency Plan */}
            <div className="card">
              <h3 className="text-xl font-semibold mb-2">Agency</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">₹2,999</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-gray-600">
                  <span className="text-green-600 mr-2">✓</span>
                  Everything in Pro
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="text-green-600 mr-2">✓</span>
                  Team accounts
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="text-green-600 mr-2">✓</span>
                  Advanced analytics
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="text-green-600 mr-2">✓</span>
                  Priority support
                </li>
              </ul>
              <Link href="/login" className="btn btn-outline w-full">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Video className="w-6 h-6" />
            <span className="text-lg font-bold">ReelRepurpose.ai</span>
          </div>
          <p className="text-gray-400 mb-4">
            Automate your video repurposing workflow
          </p>
          <p className="text-sm text-gray-500">
            © 2024 ReelRepurpose.ai. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
