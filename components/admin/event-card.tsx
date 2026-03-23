'use client'

import { Card } from '@/components/ui/card'
import { Calendar, MapPin } from 'lucide-react'

interface EventCardProps {
  id: string
  title: string
  location: string
  event_date: string
}

export function EventCard({ id, title, location, event_date }: EventCardProps) {
  const eventDate = new Date(event_date)
  const isValidDate = !isNaN(eventDate.getTime())
  const date = isValidDate
    ? eventDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      })
    : 'Coming Soon'

  return (
    <Card className="p-4 hover:shadow-sm transition-shadow duration-200 bg-white border-gray-200 rounded-2xl overflow-hidden">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
          <Calendar className="w-5 h-5 text-blue-600" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-sm line-clamp-1">{title}</h3>
          <p className="text-xs text-gray-500 line-clamp-1 flex items-center gap-1">
            <MapPin className="w-3 h-3 flex-shrink-0" />
            {location}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">{date}</span>
      </div>
    </Card>
  )
}


