'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { DashboardNav } from '@/components/dashboard-nav'
import { VideoCard } from '@/components/video-card'
import { EventCard } from '@/components/event-card'
import { MessageCard } from '@/components/message-card'
import { VideoModal } from '@/components/video-modal'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Zap, AlertCircle, Trophy, Calendar, MessageCircle, Video, ArrowRight, Target, Clock } from 'lucide-react'

interface Message {
  id: string
  title: string
  content: string
  created_at: string
}

interface Video {
  id: string
  title: string
  description: string
  category: string
  youtube_url: string
}

interface Event {
  id: string
  title: string
  description: string
  event_date: string
  location: string
  registration_url: string
}

export default function DashboardHome() {
  const router = useRouter()
  const supabase = createClient()
  const [memberName, setMemberName] = useState('Athlete')
  const [latestMessages, setLatestMessages] = useState<Message[]>([])
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([])
  const [featuredVideos, setFeaturedVideos] = useState<Video[]>([])
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [totalEvents, setTotalEvents] = useState(0)

  useEffect(() => {
    const checkMember = async () => {
      try {
        // Check for custom auth email in sessionStorage
        const userEmail = sessionStorage.getItem('userEmail')
        
        if (!userEmail) {
          console.log('[v0] No user email in sessionStorage, redirecting to login')
          router.push('/login')
          return
        }

        console.log('[v0] User authenticated with email:', userEmail)
        const normalizedEmail = userEmail.trim().toLowerCase()

        // Fetch user name from members table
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

        // Fetch latest messages
        const { data: messages, error: msgErr } = await supabase
          .from('coach_messages')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(3)

        if (messages) setLatestMessages(messages)
        if (msgErr) console.error('[v0] Messages error:', msgErr)

        // Fetch upcoming events
        const today = new Date().toISOString().split('T')[0]
        const { data: events, error: evtErr } = await supabase
          .from('events')
          .select('*')
          .gte('event_date', today)
          .order('event_date', { ascending: true })
          .limit(3)

        if (events) setUpcomingEvents(events)
        if (evtErr) console.error('[v0] Events error:', evtErr)

        // Fetch total events count
        const { count: eventCount } = await supabase
          .from('events')
          .select('*', { count: 'exact', head: true })

        if (eventCount) setTotalEvents(eventCount)

        // Fetch featured videos
        const { data: videos, error: vidErr } = await supabase
          .from('training_videos')
          .select('*')
          .limit(6)

        if (videos) setFeaturedVideos(videos)
        if (vidErr) console.error('[v0] Videos error:', vidErr)
      } catch (err: any) {
        setError('Failed to load dashboard data')
        console.error('[v0] Dashboard error:', err)
      } finally {
        setLoading(false)
      }
    }

    checkMember()
  }, [supabase, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardNav memberName={memberName} />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading your dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav memberName={memberName} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <Card className="p-4 mb-6 bg-destructive/10 border-destructive/50 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
            <p className="text-destructive">{error}</p>
          </Card>
        )}

        {/* Welcome Banner */}
        <div className="mb-10 p-8 rounded-xl bg-gradient-to-r from-primary/20 via-background to-secondary/20 border border-primary/20">
          <div className="flex items-start justify-between gap-6">
            <div className="flex-1">
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-2">Welcome back, {memberName}!</h1>
              <p className="text-lg text-muted-foreground">Ready to crush your training goals? Let's get you focused on what matters.</p>
            </div>
            <Trophy className="w-16 h-16 text-primary flex-shrink-0 opacity-20" />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="card-elevated p-6 border-primary-top">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-wide mb-1">Welcome Back</p>
                <p className="text-3xl font-bold text-foreground">{memberName}</p>
              </div>
              <Zap className="w-10 h-10 text-primary/20" />
            </div>
          </Card>
          <Card className="card-elevated p-6 border-primary-top">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-wide mb-1">Training Videos</p>
                <p className="text-3xl font-bold text-primary">{featuredVideos.length}</p>
              </div>
              <Video className="w-10 h-10 text-primary/20" />
            </div>
          </Card>
          <Card className="card-elevated p-6 border-secondary-top">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-wide mb-1">Total Events</p>
                <p className="text-3xl font-bold text-secondary">{totalEvents}</p>
              </div>
              <Calendar className="w-10 h-10 text-secondary/20" />
            </div>
          </Card>
          <Card className="card-elevated p-6 border-primary-top">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-wide mb-1">Latest Messages</p>
                <p className="text-3xl font-bold text-primary">{latestMessages.length}</p>
              </div>
              <MessageCircle className="w-10 h-10 text-primary/20" />
            </div>
          </Card>
        </div>

        {/* Coach Motivation */}
        <div className="mb-12">
          <Card className="p-8 bg-gradient-accent-subtle border-l-4 border-primary hover:shadow-primary transition-all duration-300 ease-in-out">
            <div className="flex items-start gap-4">
              <Zap className="w-7 h-7 text-primary flex-shrink-0 mt-1" />
              <div>
                <p className="text-lg font-semibold text-foreground mb-2">
                  "Consistency beats perfection. Every workout is a step closer to your goal."
                </p>
                <p className="text-sm text-muted-foreground italic">— Ironman Prashant Raut</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Latest Messages Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-1">Latest From Coach</h2>
              <p className="text-muted-foreground text-sm">New insights and training tips</p>
            </div>
            <Link href="/dashboard/messages">
              <Button className="gap-2 btn-primary-strong">
                <>
                  View All
                  <ArrowRight className="w-4 h-4" />
                </>
              </Button>
            </Link>
          </div>
          {latestMessages.length === 0 ? (
            <Card className="p-12 text-center">
              <MessageCircle className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">No messages yet. Check back soon for coach updates!</p>
            </Card>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestMessages.map((msg) => (
                <MessageCard key={msg.id} {...msg} />
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Events Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-1">Upcoming Events</h2>
              <p className="text-muted-foreground text-sm">Community races and training sessions</p>
            </div>
            <Link href="/dashboard/events">
              <Button className="gap-2 btn-secondary-strong">
                <>
                  View All
                  <ArrowRight className="w-4 h-4" />
                </>
              </Button>
            </Link>
          </div>
          {upcomingEvents.length === 0 ? (
            <Card className="p-12 text-center">
              <Calendar className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground text-lg">No upcoming events. Stay tuned for announcements!</p>
            </Card>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.map((event) => (
                <EventCard key={event.id} {...event} />
              ))}
            </div>
          )}
        </div>

        {/* Featured Training Videos Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-1">Training Videos</h2>
              <p className="text-muted-foreground text-sm">Start with these featured workouts</p>
            </div>
            <Link href="/dashboard/training">
              <Button className="gap-2 btn-primary-strong">
                <>
                  View All
                  <ArrowRight className="w-4 h-4" />
                </>
              </Button>
            </Link>
          </div>
          {featuredVideos.length === 0 ? (
            <Card className="p-16 text-center">
              <Video className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">No training videos available yet.</p>
            </Card>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredVideos.slice(0, 100).map((video) => (
                <VideoCard
                  key={video.id}
                  {...video}
                  onClick={() => setSelectedVideo(video)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Video Modal */}
        {selectedVideo && <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />}
      </main>
    </div>
  )
}
