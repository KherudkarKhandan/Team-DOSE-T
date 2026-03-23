'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { DashboardNav } from '@/components/dashboard-nav'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Mail, Calendar, User, Plus, Activity, TrendingUp, Edit2, Trash2, Check, X } from 'lucide-react'
import { FieldGroup, FieldLabel } from '@/components/ui/field'
import { deleteActivity, updateActivity } from './activities-actions'

interface MemberProfile {
  id: string
  name: string
  email: string
  created_at: string
}

interface UserActivity {
  id: string
  activity_type: string
  distance: number
  duration: number
  date: string
  created_at: string
}

export default function ProfilePage() {
  const router = useRouter()
  const [memberProfile, setMemberProfile] = useState<MemberProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({ totalDistance: 0, totalActivities: 0 })
  const [showActivityForm, setShowActivityForm] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [activities, setActivities] = useState<UserActivity[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState({
    type: 'Running',
    distance: '',
    duration: '',
    date: new Date().toISOString().split('T')[0],
  })
  const [activityForm, setActivityForm] = useState({
    type: 'Running',
    distance: '',
    duration: '',
    date: new Date().toISOString().split('T')[0],
  })
  const supabase = createClient()

  // Activities that require distance tracking
  const distanceActivities = ['Running', 'Cycling', 'Swimming', 'Walking', 'Trail Running', 'Indoor Cycling', 'Open Water Swimming']
  const allActivities = ['Running', 'Cycling', 'Swimming', 'Strength Training', 'Walking', 'Yoga', 'Mobility / Stretching', 'Trail Running', 'Indoor Cycling', 'Open Water Swimming']

  const showDistanceField = distanceActivities.includes(activityForm.type)

  useEffect(() => {
    const loadProfile = async () => {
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

        // Fetch user info from members table
        const { data: member } = await supabase
          .from('members')
          .select('*')
          .eq('email', normalizedEmail)
          .maybeSingle()

        if (member) {
          setMemberProfile({
            id: member.id,
            name: member.name || normalizedEmail.split('@')[0],
            email: member.email,
            created_at: member.created_at || new Date().toISOString(),
          })
        }

        // Fetch activity stats using the user email
        const { data: activities } = await supabase
          .from('activities')
          .select('*')
          .eq('user_email', normalizedEmail)
          .order('created_at', { ascending: false })

        if (activities) {
          const totalDistance = Math.round(activities.reduce((sum: number, a: any) => sum + (a.distance || 0), 0))
          setStats({
            totalDistance,
            totalActivities: activities.length,
          })
          setActivities(activities)
          console.log('[v0] Activities loaded:', activities.length, 'Total distance:', totalDistance)
        }
      } catch (err: any) {
        console.error('[v0] Profile page error:', err)
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [supabase, router])

  const handleAddActivity = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      // Get user email from sessionStorage (custom auth)
      const userEmail = sessionStorage.getItem('userEmail')

      if (!userEmail) {
        console.error('[v0] No user email found')
        return
      }

      const normalizedEmail = userEmail.trim().toLowerCase()

      const { error } = await supabase.from('activities').insert({
        user_email: normalizedEmail,
        activity_type: activityForm.type,
        distance: parseFloat(activityForm.distance) || 0,
        duration: activityForm.duration ? parseInt(activityForm.duration) : null,
        date: activityForm.date,
      })

      if (error) throw error

      // Update stats
      setStats({
        totalDistance: stats.totalDistance + (parseFloat(activityForm.distance) || 0),
        totalActivities: stats.totalActivities + 1,
      })

      // Reload activities
      const { data: updatedActivities } = await supabase
        .from('activities')
        .select('*')
        .eq('user_email', normalizedEmail)
        .order('created_at', { ascending: false })
      
      if (updatedActivities) {
        setActivities(updatedActivities)
      }

      setActivityForm({
        type: 'Running',
        distance: '',
        duration: '',
        date: new Date().toISOString().split('T')[0],
      })
      setShowActivityForm(false)
    } catch (err) {
      console.error('[v0] Error adding activity:', err)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteActivity = async (activityId: string) => {
    if (!confirm('Are you sure you want to delete this activity?')) return

    try {
      console.log('[v0] Calling server action to delete activity:', activityId)
      const result = await deleteActivity(activityId)

      if (!result.success) {
        throw new Error(result.error)
      }

      // Update local state
      const deletedActivity = activities.find(a => a.id === activityId)
      if (deletedActivity) {
        setStats({
          totalDistance: Math.max(0, stats.totalDistance - deletedActivity.distance),
          totalActivities: Math.max(0, stats.totalActivities - 1),
        })
      }

      setActivities(activities.filter(a => a.id !== activityId))
      console.log('[v0] Activity deleted successfully:', activityId)
    } catch (err) {
      console.error('[v0] Error deleting activity:', err)
      alert('Failed to delete activity')
    }
  }

  const handleEditActivity = (activity: UserActivity) => {
    setEditingId(activity.id)
    setEditForm({
      type: activity.activity_type,
      distance: activity.distance.toString(),
      duration: activity.duration?.toString() || '',
      date: activity.date,
    })
  }

  const handleSaveEdit = async (activityId: string) => {
    try {
      const oldActivity = activities.find(a => a.id === activityId)
      const newDistance = parseFloat(editForm.distance) || 0

      console.log('[v0] Calling server action to update activity:', activityId)
      const result = await updateActivity(activityId, {
        activity_type: editForm.type,
        distance: newDistance,
        duration: editForm.duration ? parseInt(editForm.duration) : null,
        date: editForm.date,
      })

      if (!result.success) {
        throw new Error(result.error)
      }

      // Update stats
      if (oldActivity) {
        setStats({
          totalDistance: stats.totalDistance - oldActivity.distance + newDistance,
          totalActivities: stats.totalActivities,
        })
      }

      // Update activities list
      setActivities(activities.map(a =>
        a.id === activityId
          ? {
              ...a,
              activity_type: editForm.type,
              distance: newDistance,
              duration: editForm.duration ? parseInt(editForm.duration) : 0,
              date: editForm.date,
            }
          : a
      ))

      setEditingId(null)
      console.log('[v0] Activity updated successfully:', activityId)
    } catch (err) {
      console.error('[v0] Error updating activity:', err)
      alert('Failed to update activity')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardNav memberName="Athlete" />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Loading profile...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!memberProfile) {
    return <div>Member not found</div>
  }

  const joinDate = new Date(memberProfile.created_at)
  const formattedJoinDate = joinDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav memberName={memberProfile?.name || 'Member'} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-3 flex items-center gap-3">
            <User className="w-10 h-10 text-primary" />
            My Profile
          </h1>
          <p className="text-lg text-muted-foreground">Manage your account and track your activities</p>
        </div>

        {loading ? (
          <Card className="card-elevated p-12 text-center">
            <p className="text-muted-foreground">Loading your profile...</p>
          </Card>
        ) : !memberProfile ? (
          <Card className="card-elevated p-12 text-center">
            <p className="text-muted-foreground">Unable to load profile. Please try again.</p>
          </Card>
        ) : (
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Profile Card */}
          <Card className="card-elevated p-8 md:col-span-2 space-y-8 border-primary-top">
            {/* Profile Avatar */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="w-28 h-28 rounded-full bg-gradient-primary/20 flex items-center justify-center flex-shrink-0 shadow-primary">
                <User className="w-14 h-14 text-primary" />
              </div>
              <div className="text-center sm:text-left">
                <h2 className="text-3xl font-bold text-foreground mb-1">{memberProfile.name}</h2>
                <p className="text-sm text-muted-foreground mb-2">{memberProfile.email?.split('@')[0]}</p>
                <p className="text-muted-foreground badge-primary py-1 px-3 inline-block">Team Dose-T Member</p>
              </div>
            </div>

            {/* Account Details */}
            <div className="space-y-6 border-t border-border/50 pt-8">
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-muted-foreground uppercase tracking-wide mb-2">
                  <Mail className="w-4 h-4 text-primary" />
                  Email Address
                </label>
                <p className="text-foreground font-medium">{memberProfile.email}</p>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-muted-foreground uppercase tracking-wide mb-2">
                  <Calendar className="w-4 h-4 text-secondary" />
                  Member Since
                </label>
                <p className="text-foreground font-medium">{formattedJoinDate}</p>
              </div>

              <div>
                <label className="text-sm font-bold text-muted-foreground uppercase tracking-wide mb-3 block">Status</label>
                <div className="badge-success inline-block">
                  <span className="w-2 h-2 rounded-full bg-current inline-block mr-2"></span>
                  <span>Active Member</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Stats Card */}
          <Card className="p-6 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold text-muted-foreground">Total Distance</span>
              </div>
              <div className="text-3xl font-bold text-primary">{stats.totalDistance}</div>
              <p className="text-xs text-muted-foreground">kilometers</p>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-secondary" />
                <span className="text-sm font-semibold text-muted-foreground">Activities</span>
              </div>
              <div className="text-3xl font-bold text-secondary">{stats.totalActivities}</div>
              <p className="text-xs text-muted-foreground">workouts logged</p>
            </div>
          </Card>
        </div>
        )}

        {/* Activity Logging */}
        <Card className="p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Log Activity</h2>
            {!showActivityForm && (
              <Button
                onClick={() => setShowActivityForm(true)}
                className="gap-2 bg-primary hover:bg-primary/90"
              >
                <Plus className="w-4 h-4" />
                Add Activity
              </Button>
            )}
          </div>

          {showActivityForm && (
            <form onSubmit={handleAddActivity} className="space-y-4 mb-6 p-6 bg-muted rounded-lg">
              <div className="grid md:grid-cols-2 gap-4">
                <FieldGroup>
                  <FieldLabel>Activity Type</FieldLabel>
                  <select
                    value={activityForm.type}
                    onChange={(e) => setActivityForm({ ...activityForm, type: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  >
                    {allActivities.map((activity) => (
                      <option key={activity} value={activity}>{activity}</option>
                    ))}
                  </select>
                </FieldGroup>

                {showDistanceField && (
                  <FieldGroup>
                    <FieldLabel>Distance (km)</FieldLabel>
                    <Input
                      type="number"
                      step="0.1"
                      value={activityForm.distance}
                      onChange={(e) => setActivityForm({ ...activityForm, distance: e.target.value })}
                      placeholder="0.0"
                      required
                    />
                  </FieldGroup>
                )}

                <FieldGroup>
                  <FieldLabel>Duration (minutes)</FieldLabel>
                  <Input
                    type="number"
                    value={activityForm.duration}
                    onChange={(e) => setActivityForm({ ...activityForm, duration: e.target.value })}
                    placeholder="0"
                  />
                </FieldGroup>

                <FieldGroup>
                  <FieldLabel>Date</FieldLabel>
                  <Input
                    type="date"
                    value={activityForm.date}
                    onChange={(e) => setActivityForm({ ...activityForm, date: e.target.value })}
                    required
                  />
                </FieldGroup>
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  type="submit"
                  disabled={submitting || (showDistanceField && !activityForm.distance)}
                  className="gap-2 bg-primary hover:bg-primary/90"
                >
                  <Plus className="w-4 h-4" />
                  {submitting ? 'Adding...' : 'Add Activity'}
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setShowActivityForm(false)
                    setActivityForm({
                      type: 'Running',
                      distance: '',
                      duration: '',
                      date: new Date().toISOString().split('T')[0],
                    })
                  }}
                  variant="outline"
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}

          <p className="text-sm text-muted-foreground">
            Log your daily workouts to track progress and compete on the leaderboard.
          </p>
        </Card>

        {/* My Activities Section */}
        <Card className="p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">My Activities</h2>

          {activities.length === 0 ? (
            <div className="text-center py-12">
              <Activity className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
              <p className="text-muted-foreground">No activities logged yet. Start by adding your first activity!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {activities.map((activity) => (
                <div key={activity.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                  {editingId === activity.id ? (
                    // Edit Mode
                    <div className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <FieldGroup>
                          <FieldLabel>Activity Type</FieldLabel>
                          <select
                            value={editForm.type}
                            onChange={(e) => setEditForm({ ...editForm, type: e.target.value })}
                            className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                          >
                            {allActivities.map((activity) => (
                              <option key={activity} value={activity}>{activity}</option>
                            ))}
                          </select>
                        </FieldGroup>

                        {distanceActivities.includes(editForm.type) && (
                          <FieldGroup>
                            <FieldLabel>Distance (km)</FieldLabel>
                            <Input
                              type="number"
                              step="0.1"
                              value={editForm.distance}
                              onChange={(e) => setEditForm({ ...editForm, distance: e.target.value })}
                              required
                            />
                          </FieldGroup>
                        )}

                        <FieldGroup>
                          <FieldLabel>Duration (minutes)</FieldLabel>
                          <Input
                            type="number"
                            value={editForm.duration}
                            onChange={(e) => setEditForm({ ...editForm, duration: e.target.value })}
                          />
                        </FieldGroup>

                        <FieldGroup>
                          <FieldLabel>Date</FieldLabel>
                          <Input
                            type="date"
                            value={editForm.date}
                            onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                            required
                          />
                        </FieldGroup>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleSaveEdit(activity.id)}
                          className="gap-2 bg-primary hover:bg-primary/90"
                        >
                          <Check className="w-4 h-4" />
                          Save
                        </Button>
                        <Button
                          onClick={() => setEditingId(null)}
                          variant="outline"
                        >
                          <X className="w-4 h-4" />
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    // View Mode
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-semibold text-foreground">{activity.activity_type}</span>
                          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                            {new Date(activity.date).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex gap-4 text-sm text-muted-foreground">
                          <span>{activity.distance} km</span>
                          {activity.duration && <span>{activity.duration} min</span>}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleEditActivity(activity)}
                          variant="outline"
                          size="sm"
                          className="gap-1"
                        >
                          <Edit2 className="w-4 h-4" />
                          Edit
                        </Button>
                        <Button
                          onClick={() => handleDeleteActivity(activity.id)}
                          variant="outline"
                          size="sm"
                          className="gap-1 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </Card>
        <Card className="p-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Your Access</h2>
          <p className="text-muted-foreground mb-4">
            As an active Team Dose-T member, you have full access to:
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span>50+ Training Videos</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span>Monthly Events</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span>Coach Messages</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span>Community Leaderboard</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span>Activity Tracking</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span>Member Directory</span>
            </div>
          </div>
        </Card>
      </main>
    </div>
  )
}
