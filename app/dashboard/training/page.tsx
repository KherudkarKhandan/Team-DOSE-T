'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { DashboardNav } from '@/components/dashboard-nav'
import { VideoCard } from '@/components/video-card'
import { VideoModal } from '@/components/video-modal'
import { Card } from '@/components/ui/card'
import { Video, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface TrainingVideo {
  id: string
  title: string
  description: string
  category: string
  youtube_url: string
}

export default function TrainingPage() {
  const router = useRouter()
  const [memberName, setMemberName] = useState('')
  const [videos, setVideos] = useState<TrainingVideo[]>([])
  const [selectedVideo, setSelectedVideo] = useState<TrainingVideo | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const supabase = createClient()

  useEffect(() => {
    const fetchMemberName = async () => {
      const userEmail = sessionStorage.getItem('userEmail')

      if (!userEmail) {
        router.push('/login')
        return
      }

      const normalizedEmail = userEmail.trim().toLowerCase()

      const { data: member } = await supabase
        .from('members')
        .select('name')
        .eq('email', normalizedEmail)
        .maybeSingle()

      if (member?.name) {
        setMemberName(member.name)
      }
    }

    const fetchVideos = async () => {
      const { data, error } = await supabase
        .from('training_videos')
        .select('*')
        .order('created_at', { ascending: false })

      if (!error && data) {
        setVideos(data)
      }
      setLoading(false)
    }

    fetchMemberName()
    fetchVideos()
  }, [supabase, router])

  const uniqueCategories = Array.from(
    new Set(
      videos
        .map((v) => v.category)
        .filter((c) => c && typeof c === 'string' && c.trim().length > 0)
        .map((c) => c.trim())
    )
  ).sort()

  const categories = ['All', ...uniqueCategories]

  const filteredVideos =
    selectedCategory === 'All'
      ? videos
      : videos.filter((video) => {
        const videoCategory = video.category?.toLowerCase().trim() || ''
        return videoCategory === selectedCategory.toLowerCase().trim()
      })

  return (
    <div className="min-h-screen bg-background flex flex-col">

      {/* ✅ TOP NAVBAR (FULL WIDTH) */}
      <DashboardNav />

      {/* ✅ PAGE CONTENT */}
      <div className="flex flex-col flex-1">

        {/* ✅ HEADER */}
        <header className="border-b border-border sticky top-0 z-10 bg-card/95 backdrop-blur">
          <div className="px-6 sm:px-8 py-6 space-y-6">

            {/* Title */}
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold">
                Training Videos
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                {memberName
                  ? `Welcome back, ${memberName}!`
                  : 'Access your training content'}
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-semibold">
                  Filter by Category:
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    className={`px-4 py-2 ${selectedCategory === category
                        ? 'bg-primary text-primary-foreground'
                        : ''
                      }`}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

          </div>
        </header>

        {/* ✅ MAIN CONTENT */}
        <main className="p-6 sm:p-8 flex-1 w-full">
          {loading ? (
            <div className="flex items-center justify-center min-h-96">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                <p className="text-muted-foreground">
                  Loading training videos...
                </p>
              </div>
            </div>
          ) : filteredVideos.length === 0 ? (
            <Card className="p-16 text-center">
              <Video className="w-20 h-20 text-muted-foreground/20 mx-auto mb-4" />
              <p className="text-lg font-medium text-muted-foreground">
                {selectedCategory === 'All'
                  ? 'No training videos available yet.'
                  : `No videos found in "${selectedCategory}"`}
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredVideos.map((video) => (
                <div
                  key={video.id}
                  onClick={() => setSelectedVideo(video)}
                  className="cursor-pointer hover:scale-105 transition"
                >
                  <VideoCard {...video} />
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* ✅ MODAL */}
      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </div>
  )
}