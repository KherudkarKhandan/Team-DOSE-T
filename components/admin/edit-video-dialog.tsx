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

interface TrainingVideo {
  id: string
  title: string
  category: string
  youtube_url: string
  description: string
  created_at: string
}

interface EditVideoDialogProps {
  video: TrainingVideo
  open: boolean
  onOpenChange: (open: boolean) => void
  onEdit: (videoId: string, updates: Omit<TrainingVideo, 'id' | 'created_at'>) => Promise<void>
}

export function EditVideoDialog({ video, open, onOpenChange, onEdit }: EditVideoDialogProps) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [youtube_url, setYoutubeUrl] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (video && open) {
      setTitle(video.title)
      setCategory(video.category)
      setYoutubeUrl(video.youtube_url)
      setDescription(video.description)
    }
  }, [video, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !category || !youtube_url.trim()) return

    setLoading(true)
    try {
      await onEdit(video.id, { title, category, youtube_url, description })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Edit Training Video</DialogTitle>
          <DialogDescription>Update the training video details, category, and YouTube link.</DialogDescription>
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
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={setCategory} required>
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
              {loading ? 'Saving...' : 'Save Changes'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
