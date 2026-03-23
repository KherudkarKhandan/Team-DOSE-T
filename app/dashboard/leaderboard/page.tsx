'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { DashboardNav } from '@/components/dashboard-nav'
import { Card } from '@/components/ui/card'
import { Trophy, Medal, Route, Clock } from 'lucide-react'

interface Activity {
  id: string
  user_email: string
  activity_type: string
  distance: number
  duration: number
  date: string
  created_at: string
}

interface AthleteWeeklyStats {
  email: string
  name: string
  totalDistance: number
  totalDuration: number
}

export default function LeaderboardPage() {
  const router = useRouter()
  const [memberName, setMemberName] = useState('Athlete')
  const [distanceLeaderboard, setDistanceLeaderboard] = useState<AthleteWeeklyStats[]>([])
  const [durationLeaderboard, setDurationLeaderboard] = useState<AthleteWeeklyStats[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const loadLeaderboard = async () => {
      try {
        // Get user email from sessionStorage (custom auth)
        const userEmail = sessionStorage.getItem('userEmail')

        if (!userEmail) {
          console.log('[v0] No user email found, redirecting to login')
          router.push('/login')
          return
        }

        // Get member name
        const normalizedEmail = userEmail.trim().toLowerCase()
        const { data: member } = await supabase
          .from('members')
          .select('name')
          .eq('email', normalizedEmail)
          .maybeSingle()

        if (member?.name) {
          setMemberName(member.name)
        }

        // Calculate start of current week (Monday)
        const now = new Date()
        const dayOfWeek = now.getDay()
        const diff = now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1)
        const startOfWeek = new Date(now.setDate(diff))
        startOfWeek.setHours(0, 0, 0, 0)

        // Fetch activities from this week
        const { data: activities, error } = await supabase
          .from('activities')
          .select('*')
          .gte('created_at', startOfWeek.toISOString())
          .order('created_at', { ascending: false })

        if (error) throw error

        // Build athlete weekly stats
        const athleteMap: Record<string, AthleteWeeklyStats> = {}

        activities?.forEach((activity: Activity) => {
          if (!athleteMap[activity.user_email]) {
            athleteMap[activity.user_email] = {
              email: activity.user_email,
              name: '',
              totalDistance: 0,
              totalDuration: 0,
            }
          }

          const athlete = athleteMap[activity.user_email]
          athlete.totalDistance += activity.distance || 0
          athlete.totalDuration += activity.duration || 0
        })

        // Fetch member names
        const athleteList = await Promise.all(
          Object.values(athleteMap).map(async (athlete) => {
            const { data: memberData } = await supabase
              .from('members')
              .select('name')
              .eq('email', athlete.email)
              .maybeSingle()

            athlete.name = memberData?.name || athlete.email.split('@')[0]
            return athlete
          })
        )

        // Sort by distance and duration
        const byDistance = [...athleteList].sort((a, b) => b.totalDistance - a.totalDistance)
        const byDuration = [...athleteList].sort((a, b) => b.totalDuration - a.totalDuration)

        setDistanceLeaderboard(byDistance)
        setDurationLeaderboard(byDuration)
      } finally {
        setLoading(false)
      }
    }

    loadLeaderboard()
  }, [supabase, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardNav memberName={memberName} />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading leaderboard...</p>
          </div>
        </div>
      </div>
    )
  }

  const LeaderboardTable = ({ title, icon: Icon, data, valueKey, unit }: { 
    title: string
    icon: React.ComponentType<{ className?: string }>
    data: AthleteWeeklyStats[]
    valueKey: 'totalDistance' | 'totalDuration'
    unit: string
  }) => (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <Icon className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold text-foreground">{title}</h2>
      </div>

      {data.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No activities this week</p>
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-bold">Rank</th>
                  <th className="px-6 py-3 text-left text-sm font-bold">Athlete</th>
                  <th className="px-6 py-3 text-right text-sm font-bold">{title}</th>
                </tr>
              </thead>
              <tbody>
                {data.map((athlete, idx) => (
                  <tr key={athlete.email} className={`border-b transition-colors last:border-b-0 ${
                    idx === 0 ? 'bg-primary/10' : idx === 1 || idx === 2 ? 'bg-muted/50' : 'hover:bg-muted/30'
                  }`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {idx === 0 && <Trophy className="w-5 h-5 text-primary" />}
                        {idx === 1 && <Medal className="w-5 h-5 text-secondary" />}
                        {idx === 2 && <Medal className="w-5 h-5 text-secondary/60" />}
                        <span className="font-bold text-sm">{idx + 1}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-foreground">{athlete.name}</td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-bold text-primary">
                        {Math.round(athlete[valueKey])} {unit}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  )

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav memberName={memberName} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">Weekly Leaderboard</h1>
          </div>
          <p className="text-muted-foreground">This week's top performers</p>
        </div>

        {/* Quick Stats */}
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          <Card className="p-4 border-l-4 border-primary">
            <p className="text-sm text-muted-foreground mb-1">Total Athletes</p>
            <p className="text-2xl font-bold text-primary">{distanceLeaderboard.length}</p>
          </Card>
          <Card className="p-4 border-l-4 border-secondary">
            <p className="text-sm text-muted-foreground mb-1">Total KM This Week</p>
            <p className="text-2xl font-bold text-secondary">
              {Math.round(distanceLeaderboard.reduce((sum, a) => sum + a.totalDistance, 0))} km
            </p>
          </Card>
        </div>

        {/* Two Leaderboards */}
        <div className="space-y-12">
          <LeaderboardTable 
            title="Distance (KM)"
            icon={Route}
            data={distanceLeaderboard}
            valueKey="totalDistance"
            unit="km"
          />
          <LeaderboardTable 
            title="Workout Time"
            icon={Clock}
            data={durationLeaderboard}
            valueKey="totalDuration"
            unit="min"
          />
        </div>
      </main>
    </div>
  )
}
