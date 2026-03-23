'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { DashboardNav } from '@/components/dashboard-nav'
import { EventCard } from '@/components/event-card'
import { Card } from '@/components/ui/card'
import { Calendar, Clock, Archive } from 'lucide-react'

interface Event {
  id: string
  title: string
  description: string
  event_date: string
  location: string
  registration_url: string
}

export default function EventsPage() {
  const router = useRouter()
  const [memberName, setMemberName] = useState('')
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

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
        const normalizedEmail = userEmail.trim().toLowerCase()

        // Fetch user name from members table
        const { data: member } = await supabase
          .from('members')
          .select('name')
          .eq('email', normalizedEmail)
          .maybeSingle()

        if (member?.name) {
          setMemberName(member.name)
        } else {
          setMemberName(normalizedEmail.split('@')[0] || 'Athlete')
        }

        // Fetch events
        const { data: eventsData } = await supabase
          .from('events')
          .select('*')
          .order('event_date', { ascending: true })

        if (eventsData) {
          setEvents(eventsData)
        }
      } catch (err: any) {
        console.error('[v0] Events page error:', err)
      } finally {
        setLoading(false)
      }
    }

    checkMember()
  }, [supabase, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading events...</p>
        </div>
      </div>
    )
  }

  // Separate upcoming and past events
  const today = new Date().toISOString().split('T')[0]
  const upcomingEvents = events.filter((e) => e.event_date >= today)
  const pastEvents = events.filter((e) => e.event_date < today)

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav memberName={memberName} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-start justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <Calendar className="w-10 h-10 text-secondary" />
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Team Dose-T Events</h1>
              </div>
              <p className="text-lg text-muted-foreground">
                Join our community for races, training sessions, and endurance challenges. Register and connect with Team Dose-T athletes.
              </p>
            </div>
          </div>
        </div>

        {events.length === 0 ? (
          <Card className="card-elevated p-16 text-center">
            <Calendar className="w-20 h-20 text-muted-foreground/15 mx-auto mb-4" />
            <p className="text-muted-foreground text-lg font-medium">No events scheduled yet.</p>
            <p className="text-sm text-muted-foreground mt-2">Check back soon for upcoming races and training sessions!</p>
          </Card>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <div key={event.id} className="animate-fade-in">
                <EventCard {...event} />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
