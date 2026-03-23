'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { DashboardNav } from '@/components/dashboard-nav'
import { VideoCard } from '@/components/video-card'
import { Button } from '@/components/ui/button'
import { Suspense } from 'react'
import { Film, Filter, Trophy } from 'lucide-react'

interface Video {
  id: string
  title: string
  description: string
  category: string
  youtube_url: string
}

function VideosContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [memberName, setMemberName] = useState('')
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    searchParams.get('category') || null
  )
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)
  const supabase = createClient()

  const categories = ['Yoga', 'Cardio', 'Calisthenics', 'Plyometrics', 'Breathing Exercises', 'Warm-up', 'Cool-down', 'Strength']

  useEffect(() => {
    const checkMember = async () => {
      try {
        // Get user email from sessionStorage (custom auth)
        const userEmail = sessionStorage.getItem('userEmail')

        if (!userEmail) {
          console.log('[v0] No user email found, redirecting to login')
          router.push('/login')
          return
        }

        console.log('[v0] User authenticated with email:', userEmail)

        // Normalize email and fetch name from members table
        const normalizedEmail = userEmail.trim().toLowerCase()

        const { data: member, error: memberError } = await supabase
          .from('members')
          .select('name')
          .eq('email', normalizedEmail)
          .maybeSingle()

        if (member?.name) {
          setMemberName(member.name)
          console.log('[v0] Member name loaded:', member.name)
        } else {
          console.log('[v0] Member not found, using email prefix')
          setMemberName(normalizedEmail?.split('@')[0] || 'Athlete')
        }

        if (memberError && memberError.code !== 'PGRST116') {
          console.error('[v0] Member query error:', memberError)
        }

        // Fetch videos
        let query = supabase.from('training_videos').select('*')

        if (selectedCategory) {
          query = query.eq('category', selectedCategory)
        }

        const { data } = await query.order('created_at', { ascending: false })

        if (data) setVideos(data)
      } finally {
        setLoading(false)
      }
    }

    checkMember()
  }, [supabase, router, selectedCategory])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading videos...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav memberName={memberName} />

      <main className="w-full">
        {/* Unified Header Banner - Full Width */}
        <div className="w-full bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-100 border-b border-blue-200/50 shadow-sm">
          <div className="w-full px-4 sm:px-6 lg:px-8 py-10 md:py-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
              {/* Title and Welcome Section */}
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-primary/10 rounded-xl flex-shrink-0">
                    <Film className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-foreground">Training Videos</h1>
                    <p className="text-sm text-muted-foreground mt-1">Welcome back, {memberName}!</p>
                  </div>
                </div>
                <p className="text-base text-muted-foreground ml-16">Master your training with our comprehensive video library. Learn from Prashant and the Team Dose-T coaches.</p>
              </div>

              {/* Trophy Icon - Desktop Only */}
              <div className="hidden md:flex items-center justify-center flex-shrink-0">
                <div className="p-4 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full">
                  <Trophy className="w-12 h-12 text-white" />
                </div>
              </div>
            </div>

            {/* Category Filter Section - Integrated into Header */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-primary" />
                <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Filter by Category</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`px-4 py-2 rounded-full font-semibold text-xs sm:text-sm transition-all duration-300 ${
                    selectedCategory === null
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-white text-foreground border border-gray-300 hover:border-primary hover:bg-gray-50'
                  }`}
                >
                  All
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full font-semibold text-xs sm:text-sm transition-all duration-300 ${
                      selectedCategory === cat
                        ? 'bg-primary text-white shadow-md'
                        : 'bg-white text-foreground border border-gray-300 hover:border-primary hover:bg-gray-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Content Section - Videos Grid */}
        <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
          {videos.length === 0 ? (
            <div className="py-20 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
                <Film className="w-8 h-8 text-muted-foreground/40" />
              </div>
              <p className="text-lg font-semibold text-foreground mb-2">No videos found</p>
              <p className="text-muted-foreground">Try selecting a different category or check back soon for new training content.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {videos.map((video) => (
                <VideoCard
                  key={video.id}
                  {...video}
                  onClick={() => setSelectedVideo(video)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Video Modal - Enhanced Design */}
        {selectedVideo && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="bg-card rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-border/30 shadow-2xl">
              {/* Modal Header */}
              <div className="sticky top-0 bg-gradient-to-r from-card to-card/80 border-b border-border/30 p-6 flex items-center justify-between backdrop-blur-sm">
                <h2 className="text-2xl font-bold text-foreground line-clamp-1">{selectedVideo.title}</h2>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="text-muted-foreground hover:text-foreground hover:bg-muted p-2 rounded-lg transition-all duration-200"
                  aria-label="Close video"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Video Embed */}
              <div className="aspect-video w-full bg-black">
                {selectedVideo.youtube_url && (() => {
                  const urlParams = new URLSearchParams(new URL(selectedVideo.youtube_url).search)
                  const videoId = urlParams.get('v')
                  if (videoId) {
                    return (
                      <iframe
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                        title={selectedVideo.title}
                        className="w-full h-full"
                        allowFullScreen
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      />
                    )
                  }
                  return null
                })()}
              </div>

              {/* Video Info */}
              <div className="p-8 border-t border-border/30">
                <p className="text-muted-foreground mb-6 text-base leading-relaxed">{selectedVideo.description}</p>
                <div className="flex items-center gap-3">
                  <span className="inline-block px-4 py-2 bg-primary/10 text-primary text-sm rounded-full font-semibold border border-primary/20">
                    {selectedVideo.category}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default function VideosPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VideosContent />
    </Suspense>
  )
}
