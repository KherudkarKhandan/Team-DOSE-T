import { Card } from '@/components/ui/card'
import { MessageCircle } from 'lucide-react'

interface MessageCardProps {
  title: string
  content: string
  created_at: string
}

export function MessageCard({ title, content, created_at }: MessageCardProps) {
  const date = new Date(created_at)
  const formattedDate = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <Card className="p-3 sm:p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start gap-2 sm:gap-3">
        <MessageCircle className="w-4 sm:w-5 h-4 sm:h-5 text-primary flex-shrink-0 mt-0.5 sm:mt-1" />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground mb-1 text-sm sm:text-base line-clamp-2">{title}</h3>
          <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 sm:line-clamp-3 mb-2">{content}</p>
          <p className="text-xs text-muted-foreground">{formattedDate}</p>
        </div>
      </div>
    </Card>
  )
}
