'use client'

import { useState } from 'react'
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const CATEGORIES = ['Yoga', 'Cardio', 'Calisthenics', 'Plyometrics', 'Breathing Exercises', 'Warm-up', 'Cool-down', 'Strength']
const CATEGORY_LABELS = {
  Yoga: 'Yoga',
  Cardio: 'Cardio',
  Calisthenics: 'Calisthenics',
  Plyometrics: 'Plyometrics',
  'Breathing Exercises': 'Breathing Exercises',
  'Warm-up': 'Warm-up Exercises',
  'Cool-down': 'Cool-down Stretches',
  Strength: 'Strength Training',
}

interface AddVideoDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAdd: (video: {
    title: string
    category: string
    youtube_url: string
    description: string
  }) => Promise<void>
}

export function AddVideoDialog({ open, onOpenChange, onAdd }: AddVideoDialogProps) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [youtube_url, setYoutubeUrl] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate all fields
    if (!title.trim()) {
      alert('Please enter a video title')
      return
    }
    if (!category) {
      alert('Please select a category')
      return
    }
    if (!youtube_url.trim()) {
      alert('Please enter a YouTube URL')
      return
    }

    console.log('[v0] Submitting video with category:', category)

    setLoading(true)
    try {
      await onAdd({ title, category, youtube_url, description })
      setTitle('')
      setCategory('')
      setYoutubeUrl('')
      setDescription('')
    } catch (error) {
      console.error('[v0] Error in handleSubmit:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add Training Video</DialogTitle>
          <DialogDescription>Upload a new training video to the platform. Include title, description, category, and YouTube link.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Video Title</Label>
            <Input
              id="title"
              placeholder="Enter video title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category *</Label>
            <Select value={category} onValueChange={(value) => {
              console.log('[v0] Category changed to:', value)
              setCategory(value)
            }}>
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent position="popper" className="w-full">
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {CATEGORY_LABELS[cat as keyof typeof CATEGORY_LABELS]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="youtube">YouTube URL</Label>
            <Input
              id="youtube"
              placeholder="https://www.youtube.com/watch?v=..."
              value={youtube_url}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Enter video description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="bg-primary">
              {loading ? 'Adding...' : 'Add Video'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
