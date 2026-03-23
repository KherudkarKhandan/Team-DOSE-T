'use client'

import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

interface Event {
  id: string
  title: string
  location: string
  event_date: string
  description: string
  registration_url: string
  created_at: string
}

interface EditEventDialogProps {
  event: Event
  open: boolean
  onOpenChange: (open: boolean) => void
  onEdit: (eventId: string, updates: Omit<Event, 'id' | 'created_at'>) => Promise<void>
}

export function EditEventDialog({ event, open, onOpenChange, onEdit }: EditEventDialogProps) {
  const [title, setTitle] = useState('')
  const [location, setLocation] = useState('')
  const [event_date, setEventDate] = useState('')
  const [description, setDescription] = useState('')
  const [registration_url, setRegistrationUrl] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (event && open) {
      setTitle(event.title)
      setLocation(event.location)
      setEventDate(event.event_date)
      setDescription(event.description)
      setRegistrationUrl(event.registration_url)
    }
  }, [event, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !location.trim() || !event_date) return

    setLoading(true)
    try {
      await onEdit(event.id, { title, location, event_date, description, registration_url })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Edit Event</DialogTitle>
          <DialogDescription>Update event details, date, location, and registration link.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Event Title</Label>
            <Input
              id="title"
              placeholder="Enter event title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              placeholder="Enter event location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Event Date</Label>
            <Input
              id="date"
              type="date"
              value={event_date}
              onChange={(e) => setEventDate(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Enter event description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="registration">Registration URL</Label>
            <Input
              id="registration"
              type="url"
              placeholder="https://example.com/register"
              value={registration_url}
              onChange={(e) => setRegistrationUrl(e.target.value)}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="bg-primary">
              {loading ? 'Saving...' : 'Save Changes'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
