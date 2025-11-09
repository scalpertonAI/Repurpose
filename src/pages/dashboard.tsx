// ==============================================
// Dashboard Page - Main User Dashboard
// ==============================================

import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { supabase, getCurrentUser } from '@/lib/supabase'
import { Video, Upload, Zap, Calendar, BarChart, Settings, LogOut } from 'lucide-react'
import Link from 'next/link'
import { toast } from 'sonner'
import { signOut } from '@/lib/supabase'

interface DashboardStats {
  totalVideos: number
  videosThisMonth: number
  scheduledPosts: number
  connectedPlatforms: number
}

export default function Dashboard() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [stats, setStats] = useState<DashboardStats>({
    totalVideos: 0,
    videosThisMonth: 0,
    scheduledPosts: 0,
    connectedPlatforms: 0,
  })

  useEffect(() => {
    checkAuth()
    loadDashboardData()
  }, [])

  const checkAuth = async () => {
    const currentUser = await getCurrentUser()
    if (!currentUser) {
      router.push('/login')
      return
    }
    setUser(currentUser)
  }

  const loadDashboardData = async () => {
    try {
      const currentUser = await getCurrentUser()
      if (!currentUser) return

      // Fetch stats (simplified - in production, create a dedicated API endpoint)
      const { data: videos } = await supabase
        .from('videos')
        .select('id, created_at')
        .eq('user_id', currentUser.id)

      const { data: schedules } = await supabase
        .from('schedules')
        .select('id')
        .eq('status', 'pending')

      const { data: connections } = await supabase
        .from('social_connections')
        .select('id')
        .eq('user_id', currentUser.id)
        .eq('is_active', true)

      const thisMonth = new Date()
      thisMonth.setDate(1)
      thisMonth.setHours(0, 0, 0, 0)

      setStats({
        totalVideos: videos?.length || 0,
        videosThisMonth: videos?.filter(v => new Date(v.created_at) >= thisMonth).length || 0,
        scheduledPosts: schedules?.length || 0,
        connectedPlatforms: connections?.length || 0,
      })
    } catch (error) {
      console.error('Error loading dashboard:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignOut = async () => {
    try {
      await signOut()
      toast.success('Signed out successfully')
      router.push('/')
    } catch (error) {
      toast.error('Failed to sign out')
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-2">
              <Video className="w-8 h-8 text-primary-600" />
              <span className="text-xl font-bold text-gradient">ReelRepurpose.ai</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{user?.email}</span>
              <button onClick={handleSignOut} className="btn btn-ghost">
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back!</h1>
          <p className="text-gray-600">Here's what's happening with your content</p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Videos</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalVideos}</p>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <Video className="w-6 h-6 text-primary-600" />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">This Month</p>
                <p className="text-3xl font-bold text-gray-900">{stats.videosThisMonth}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Upload className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Scheduled</p>
                <p className="text-3xl font-bold text-gray-900">{stats.scheduledPosts}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Connected</p>
                <p className="text-3xl font-bold text-gray-900">{stats.connectedPlatforms}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <Link href="/upload" className="card card-hover cursor-pointer text-center">
              <Upload className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <h3 className="font-semibold mb-1">Upload Video</h3>
              <p className="text-sm text-gray-600">Upload and process new video</p>
            </Link>

            <Link href="/videos" className="card card-hover cursor-pointer text-center">
              <Video className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <h3 className="font-semibold mb-1">My Videos</h3>
              <p className="text-sm text-gray-600">View all uploaded videos</p>
            </Link>

            <Link href="/analytics" className="card card-hover cursor-pointer text-center">
              <BarChart className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <h3 className="font-semibold mb-1">Analytics</h3>
              <p className="text-sm text-gray-600">View performance metrics</p>
            </Link>

            <Link href="/settings" className="card card-hover cursor-pointer text-center">
              <Settings className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h3 className="font-semibold mb-1">Settings</h3>
              <p className="text-sm text-gray-600">Manage account & platforms</p>
            </Link>
          </div>
        </div>

        {/* Recent Videos */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Recent Videos</h2>
          <div className="text-center py-12 text-gray-500">
            <Video className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="mb-4">No videos yet</p>
            <Link href="/upload" className="btn btn-primary">
              Upload Your First Video
            </Link>
          </div>
        </div>

        {/* Platform Connections */}
        <div className="mt-8 card">
          <h2 className="text-xl font-semibold mb-4">Connected Platforms</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="p-4 border border-gray-200 rounded-lg text-center">
              <div className="platform-icon platform-instagram mx-auto mb-2">
                <span className="font-bold">IG</span>
              </div>
              <p className="text-sm font-medium mb-1">Instagram</p>
              <button className="text-xs btn btn-outline">Connect</button>
            </div>

            <div className="p-4 border border-gray-200 rounded-lg text-center">
              <div className="platform-icon platform-youtube mx-auto mb-2">
                <span className="font-bold">YT</span>
              </div>
              <p className="text-sm font-medium mb-1">YouTube</p>
              <button className="text-xs btn btn-outline">Connect</button>
            </div>

            <div className="p-4 border border-gray-200 rounded-lg text-center">
              <div className="platform-icon platform-tiktok mx-auto mb-2">
                <span className="font-bold">TT</span>
              </div>
              <p className="text-sm font-medium mb-1">TikTok</p>
              <button className="text-xs btn btn-outline">Connect</button>
            </div>

            <div className="p-4 border border-gray-200 rounded-lg text-center">
              <div className="platform-icon platform-linkedin mx-auto mb-2">
                <span className="font-bold">LI</span>
              </div>
              <p className="text-sm font-medium mb-1">LinkedIn</p>
              <button className="text-xs btn btn-outline">Connect</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
