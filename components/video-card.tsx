import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Play } from 'lucide-react'

interface VideoCardProps {
  title: string
  description: string
  category: string
  youtube_url: string
  onClick?: () => void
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

export function VideoCard({ title, description, category, youtube_url, onClick }: VideoCardProps) {
  const videoId = getYouTubeId(youtube_url)

  return (
    <Card
      className="overflow-hidden cursor-pointer h-full flex flex-col group rounded-xl border-0 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 ease-in-out hover-glow"
      onClick={onClick}
    >
      {/* Thumbnail Container - 16:9 Ratio */}
      <div className="relative bg-black h-56 flex items-center justify-center overflow-hidden">
        {videoId && (
          <img
            src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        )}
        {/* Play Button Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-primary/90 backdrop-blur-sm p-4 rounded-full hover:bg-primary transition-colors">
            <Play className="w-8 h-8 text-white" fill="white" />
          </div>
        </div>
      </div>

      {/* Content Container */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Title */}
        <h3 className="font-bold text-lg text-foreground line-clamp-2 mb-3 leading-snug">{title}</h3>
        
        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1 leading-relaxed">{description}</p>

        {/* Footer with Badge and Icon */}
        <div className="flex items-center justify-between pt-4 border-t border-border/30">
          <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 font-semibold text-xs px-3 py-1">
            {category}
          </Badge>
          <Play className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>
    </Card>
  )
}
