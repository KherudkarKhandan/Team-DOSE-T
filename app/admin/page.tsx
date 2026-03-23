'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase-client'
import { Card } from '@/components/ui/card'
import { Users, Video, Calendar, MessageSquare } from 'lucide-react'
import { MemberCard } from '@/components/admin/member-card'
import { EventCard } from '@/components/admin/event-card'
import { AdminHeader } from '@/components/admin/admin-header'

interface Stats {
  totalMembers: number
  totalVideos: number
  totalEvents: number
  totalMessages: number
  recentMembers: any[]
  recentEvents: any[]
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalMembers: 0,
    totalVideos: 0,
    totalEvents: 0,
    totalMessages: 0,
    recentMembers: [],
    recentEvents: [],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      const supabase = createClient()

      try {
        // Fetch all data
        const [membersRes, videosRes, eventsRes, messagesRes] = await Promise.all([
          supabase.from('members').select('*', { count: 'exact' }),
          supabase.from('training_videos').select('*', { count: 'exact' }),
          supabase.from('events').select('*', { count: 'exact' }),
          supabase.from('coach_messages').select('*', { count: 'exact' }),
        ])

        // Fetch recent items
        const recentMembersRes = await supabase
          .from('members')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(5)

        const recentEventsRes = await supabase
          .from('events')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(5)

        setStats({
          totalMembers: membersRes.count || 0,
          totalVideos: videosRes.count || 0,
          totalEvents: eventsRes.count || 0,
          totalMessages: messagesRes.count || 0,
          recentMembers: recentMembersRes.data || [],
          recentEvents: recentEventsRes.data || [],
        })
      } catch (error) {
        console.error('[v0] Failed to fetch stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center text-muted-foreground">Loading...</div>
      </div>
    )
  }

  const StatCard = ({ icon: Icon, label, value, color = 'primary' }: any) => (
    <Card className={`p-3 sm:p-4 hover:shadow-sm transition-all duration-200 ease-in-out border-l-4 rounded-2xl ${
      color === 'primary' ? 'border-orange-500 bg-gradient-to-br from-orange-50/50 to-white' : color === 'secondary' ? 'border-blue-500 bg-gradient-to-br from-blue-50/50 to-white' : 'border-orange-500 bg-gradient-to-br from-orange-50/50 to-white'
    }`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <p className="text-xs sm:text-xs font-medium text-gray-600 mb-2">{label}</p>
          <p className={`text-2xl sm:text-3xl font-bold ${color === 'primary' ? 'text-orange-600' : color === 'secondary' ? 'text-blue-600' : 'text-orange-600'}`}>
            {value}
          </p>
        </div>
        <div className={`${color === 'primary' ? 'bg-orange-100' : color === 'secondary' ? 'bg-blue-100' : 'bg-orange-100'} p-2.5 rounded-xl flex-shrink-0`}>
          <Icon className={`h-5 w-5 ${color === 'primary' ? 'text-orange-600' : color === 'secondary' ? 'text-blue-600' : 'text-orange-600'}`} />
        </div>
      </div>
    </Card>
  )

  return (
    <div className="flex-1 overflow-auto bg-gray-50">
      {/* Header */}
      <AdminHeader />
      
      <div className="p-4 sm:p-6 space-y-5 max-w-6xl mx-auto">
        {/* Welcome Section */}
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-900">Dashboard Overview</h2>
          <p className="text-sm text-gray-600 mt-1">Monitor platform activity at a glance</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <StatCard icon={Users} label="Members" value={stats.totalMembers} color="primary" />
          <StatCard icon={Video} label="Videos" value={stats.totalVideos} color="secondary" />
          <StatCard icon={Calendar} label="Events" value={stats.totalEvents} color="primary" />
          <StatCard icon={MessageSquare} label="Messages" value={stats.totalMessages} color="secondary" />
        </div>

        {/* Recent Members */}
        <div>
          <div className="mb-3">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <span className="w-1 h-6 bg-orange-500 rounded-full"></span>
              Recent Members
            </h3>
          </div>
          {stats.recentMembers.length === 0 ? (
            <Card className="p-8 text-center rounded-2xl bg-white border-gray-200">
              <Users className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-500">No members yet</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {stats.recentMembers.map((member) => (
                <MemberCard key={member.id} {...member} />
              ))}
            </div>
          )}
        </div>

        {/* Recent Events */}
        <div>
          <div className="mb-3">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
              Recent Events
            </h3>
          </div>
          {stats.recentEvents.length === 0 ? (
            <Card className="p-8 text-center rounded-2xl bg-white border-gray-200">
              <Calendar className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-500">No events yet</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {stats.recentEvents.map((event) => (
                <EventCard key={event.id} {...event} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
