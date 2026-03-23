import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface EventCardProps {
  title: string
  description: string
  event_date: string
  location: string
  registration_url: string
}

export function EventCard({ title, description, event_date, location, registration_url }: EventCardProps) {
  const date = new Date(event_date)
  const isValidDate = !isNaN(date.getTime())
  const formattedDate = isValidDate
    ? date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Coming Soon'

  return (
    <Card className="p-4 hover:shadow-lg transition-shadow">
      <div className="space-y-3">
        <h3 className="font-semibold text-lg text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{location}</span>
          </div>
        </div>

        <Button
          asChild
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <a href={registration_url} target="_blank" rel="noopener noreferrer">
            Register
          </a>
        </Button>
      </div>
    </Card>
  )
}
