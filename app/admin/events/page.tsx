'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase-client'
import { addEvent, updateEvent, deleteEvent } from '@/app/admin/admin-actions'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Trash2, Edit2, Search } from 'lucide-react'
import { AddEventDialog } from '@/components/admin/add-event-dialog'
import { EditEventDialog } from '@/components/admin/edit-event-dialog'

interface Event {
  id: string
  title: string
  location: string
  event_date: string
  description: string
  registration_url: string
  created_at: string
}

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [editingEvent, setEditingEvent] = useState<Event | null>(null)

  useEffect(() => {
    fetchEvents()
  }, [])

  useEffect(() => {
    if (searchQuery.trim()) {
      setFilteredEvents(
        events.filter(
          (e) =>
            e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            e.location.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    } else {
      setFilteredEvents(events)
    }
  }, [searchQuery, events])

  const fetchEvents = async () => {
    const supabase = createClient()
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('event_date', { ascending: true })

      if (error) throw error
      setEvents(data || [])
    } catch (error) {
      console.error('[v0] Failed to fetch events:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteEvent = async (eventId: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return

    try {
      const result = await deleteEvent(eventId)
      if (result.success) {
        setEvents(events.filter((e) => e.id !== eventId))
      } else {
        console.error('[v0] Failed to delete event:', result.error)
      }
    } catch (error) {
      console.error('[v0] Failed to delete event:', error)
    }
  }

  const handleAddEvent = async (newEvent: Omit<Event, 'id' | 'created_at'>) => {
    try {
      const result = await addEvent(newEvent)
      if (result.success && result.data) {
        const updatedEvents = [...events, result.data].sort((a, b) => new Date(a.event_date).getTime() - new Date(b.event_date).getTime())
        setEvents(updatedEvents)
        setShowAddDialog(false)
      } else {
        console.error('[v0] Failed to add event:', result.error)
      }
    } catch (error) {
      console.error('[v0] Failed to add event:', error)
    }
  }

  const handleEditEvent = async (eventId: string, updates: Omit<Event, 'id' | 'created_at'>) => {
    try {
      const result = await updateEvent(eventId, updates)
      if (result.success) {
        const updatedEvents = events.map((e) =>
          e.id === eventId ? { ...e, ...updates } : e
        )
        setEvents(updatedEvents.sort((a, b) => new Date(a.event_date).getTime() - new Date(b.event_date).getTime()))
        setEditingEvent(null)
      } else {
        console.error('[v0] Failed to update event:', result.error)
      }
    } catch (error) {
      console.error('[v0] Failed to update event:', error)
    }
}


  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center text-muted-foreground">Loading events...</div>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Events Management</h1>
          <p className="text-muted-foreground mt-2">Manage Team Dose-T events</p>
        </div>
        <Button
          onClick={() => setShowAddDialog(true)}
          className="gap-2 bg-primary hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          Add Event
        </Button>
      </div>

      {/* Search Bar */}
      <Card className="p-4">
        <div className="flex items-center gap-2">
          <Search className="h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search by title or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-0"
          />
        </div>
      </Card>

      {/* Events Table */}
      <Card className="p-6 overflow-x-auto">
        {filteredEvents.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            {searchQuery ? 'No events found matching your search.' : 'No events yet.'}
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b">
              <tr>
                <th className="text-left py-3 px-4 font-semibold">Title</th>
                <th className="text-left py-3 px-4 font-semibold">Location</th>
                <th className="text-left py-3 px-4 font-semibold">Date</th>
                <th className="text-left py-3 px-4 font-semibold">Registration</th>
                <th className="text-right py-3 px-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEvents.map((event) => (
                <tr key={event.id} className="border-b hover:bg-muted/50">
                  <td className="py-3 px-4 font-medium">{event.title}</td>
                  <td className="py-3 px-4">{event.location}</td>
                  <td className="py-3 px-4 text-muted-foreground">
                    {new Date(event.event_date).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    {event.registration_url ? (
                      <a
                        href={event.registration_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary underline"
                      >
                        Link
                      </a>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingEvent(event)}
                      className="gap-1"
                    >
                      <Edit2 className="h-4 w-4" />
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDeleteEvent(event.id)}
                      className="gap-1"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      {/* Dialogs */}
      <AddEventDialog
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
        onAdd={handleAddEvent}
      />
      {editingEvent && (
        <EditEventDialog
          event={editingEvent}
          open={!!editingEvent}
          onOpenChange={(open) => !open && setEditingEvent(null)}
          onEdit={handleEditEvent}
        />
      )}
    </div>
  )
}
