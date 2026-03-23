'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase-client'
import { addTrainingVideo, updateTrainingVideo, deleteTrainingVideo } from '@/app/admin/admin-actions'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Trash2, Edit2, Search } from 'lucide-react'
import { AddVideoDialog } from '@/components/admin/add-video-dialog'
import { EditVideoDialog } from '@/components/admin/edit-video-dialog'

interface TrainingVideo {
  id: string
  title: string
  category: string
  youtube_url: string
  description: string
  created_at: string
}

export default function TrainingVideosPage() {
  const [videos, setVideos] = useState<TrainingVideo[]>([])
  const [filteredVideos, setFilteredVideos] = useState<TrainingVideo[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [editingVideo, setEditingVideo] = useState<TrainingVideo | null>(null)

  useEffect(() => {
    fetchVideos()
  }, [])

  useEffect(() => {
    if (searchQuery.trim()) {
      setFilteredVideos(
        videos.filter(
          (v) =>
            v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            v.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    } else {
      setFilteredVideos(videos)
    }
  }, [searchQuery, videos])

  const fetchVideos = async () => {
    const supabase = createClient()
    try {
      const { data, error } = await supabase
        .from('training_videos')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setVideos(data || [])
    } catch (error) {
      console.error('[v0] Failed to fetch videos:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteVideo = async (videoId: string) => {
    if (!confirm('Are you sure you want to delete this video?')) return

    try {
      const result = await deleteTrainingVideo(videoId)
      if (result.success) {
        setVideos(videos.filter((v) => v.id !== videoId))
      } else {
        console.error('[v0] Failed to delete video:', result.error)
      }
    } catch (error) {
      console.error('[v0] Failed to delete video:', error)
    }
  }

  const handleAddVideo = async (newVideo: Omit<TrainingVideo, 'id' | 'created_at'>) => {
    try {
      console.log('[v0] Calling addTrainingVideo with:', newVideo)
      const result = await addTrainingVideo(newVideo)
      if (result.success && result.data) {
        setVideos([result.data, ...videos])
        setShowAddDialog(false)
        alert('Video added successfully!')
      } else {
        const errorMsg = result.error || 'Unknown error'
        console.error('[v0] Failed to add video:', errorMsg)
        alert(`Failed to add video: ${errorMsg}`)
      }
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : String(error)
      console.error('[v0] Failed to add video:', errorMsg)
      alert(`Error: ${errorMsg}`)
    }
  }

  const handleEditVideo = async (videoId: string, updates: Omit<TrainingVideo, 'id' | 'created_at'>) => {
    try {
      const result = await updateTrainingVideo(videoId, updates)
      if (result.success) {
        setVideos(
          videos.map((v) =>
            v.id === videoId ? { ...v, ...updates } : v
          )
        )
        setEditingVideo(null)
      } else {
        console.error('[v0] Failed to update video:', result.error)
      }
    } catch (error) {
      console.error('[v0] Failed to update video:', error)
    }
  }

  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center text-muted-foreground">Loading videos...</div>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Training Videos</h1>
          <p className="text-muted-foreground mt-2">Manage training video library</p>
        </div>
        <Button
          onClick={() => setShowAddDialog(true)}
          className="gap-2 bg-primary hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          Add Video
        </Button>
      </div>

      {/* Search Bar */}
      <Card className="p-4">
        <div className="flex items-center gap-2">
          <Search className="h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search by title or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-0"
          />
        </div>
      </Card>

      {/* Videos Table */}
      <Card className="p-6 overflow-x-auto">
        {filteredVideos.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            {searchQuery ? 'No videos found matching your search.' : 'No videos yet.'}
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b">
              <tr>
                <th className="text-left py-3 px-4 font-semibold">Title</th>
                <th className="text-left py-3 px-4 font-semibold">Category</th>
                <th className="text-left py-3 px-4 font-semibold">YouTube URL</th>
                <th className="text-right py-3 px-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredVideos.map((video) => (
                <tr key={video.id} className="border-b hover:bg-muted/50">
                  <td className="py-3 px-4 font-medium">{video.title}</td>
                  <td className="py-3 px-4">
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium">
                      {video.category}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">
                    <a href={video.youtube_url} target="_blank" rel="noopener noreferrer" className="underline">
                      View
                    </a>
                  </td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingVideo(video)}
                      className="gap-1"
                    >
                      <Edit2 className="h-4 w-4" />
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDeleteVideo(video.id)}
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
      <AddVideoDialog
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
        onAdd={handleAddVideo}
      />
      {editingVideo && (
        <EditVideoDialog
          video={editingVideo}
          open={!!editingVideo}
          onOpenChange={(open) => !open && setEditingVideo(null)}
          onEdit={handleEditVideo}
        />
      )}
    </div>
  )
}
