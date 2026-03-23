'use client'

import React, { useState } from 'react'
import { Maximize2, Minimize2, X } from 'lucide-react'

export interface VideoModalProps {
  video: {
    id: string
    title: string
    description: string
    category: string
    youtube_url: string
  } | null
  onClose: () => void
}

// Extract YouTube video ID from various URL formats
function getYouTubeId(url: string): string {
  if (!url) return ''
  
  try {
    // Handle youtube.com/watch?v=ID format
    const urlParams = new URLSearchParams(new URL(url).search)
    const videoId = urlParams.get('v')
    if (videoId) return videoId

    // Handle youtu.be/ID format
    const regExp = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/
    const match = url.match(regExp)
    return match ? match[1] : ''
  } catch (error) {
    console.error('[v0] Error extracting YouTube ID:', error)
    return ''
  }
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  const [isFullScreen, setIsFullScreen] = useState(true)

  // Handle Escape key to close modal and prevent body scroll
  React.useEffect(() => {
    if (!video) return

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden'

    window.addEventListener('keydown', handleEscape)
    return () => {
      window.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'auto'
    }
  }, [onClose, video])

  if (!video) return null

  const videoId = getYouTubeId(video.youtube_url)

  return (
    <>
      {/* Fullscreen Modal Overlay with fade-in animation */}
      <div
        className="fixed inset-0 bg-black/95 z-50 animate-in fade-in duration-200"
        onClick={onClose}
        aria-label="Close video player"
      />

      {/* Fullscreen Video Container */}
      <div className="fixed inset-0 z-50 flex flex-col w-screen h-screen animate-in fade-in duration-300">
        {/* Top Control Bar */}
        <div className="bg-gradient-to-b from-black/80 to-transparent p-4 flex items-center justify-between z-10">
          <h2 className="text-white font-semibold line-clamp-1">{video.title}</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFullScreen(!isFullScreen)}
              className="text-white hover:text-white/80 transition-colors p-2 hover:bg-white/10 rounded"
              aria-label={isFullScreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              title={isFullScreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            >
              {isFullScreen ? (
                <Minimize2 className="w-5 h-5" />
              ) : (
                <Maximize2 className="w-5 h-5" />
              )}
            </button>
            <button
              onClick={onClose}
              className="text-white hover:text-white/80 transition-colors p-2 hover:bg-white/10 rounded"
              aria-label="Close video player"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Player Area */}
        <div className="flex-1 bg-black relative overflow-hidden">
          {videoId ? (
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&fs=1&modestbranding=1`}
              title={video.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ border: 'none' }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <p className="text-lg mb-2 text-white">Unable to load video</p>
                <p className="text-sm text-white/60">Invalid YouTube URL</p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Info Bar */}
        <div className="bg-gradient-to-t from-black/90 to-black/50 p-6 space-y-4 max-h-48 overflow-y-auto">
          <div className="max-w-7xl mx-auto w-full">
            <h2 className="text-xl font-bold text-white mb-2">{video.title}</h2>
            <p className="text-sm text-gray-300 mb-4 leading-relaxed">{video.description}</p>
            <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs rounded-full font-medium">
              {video.category}
            </span>
          </div>
        </div>
      </div>
    </>
  )
}

