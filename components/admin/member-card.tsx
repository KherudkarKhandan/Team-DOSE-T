'use client'

import { Card } from '@/components/ui/card'
import { User } from 'lucide-react'

interface MemberCardProps {
  id: string
  name: string
  email: string
  created_at: string
  showActions?: boolean
}

export function MemberCard({ id, name, email, created_at, showActions = false }: MemberCardProps) {
  const date = new Date(created_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })

  return (
    <Card className="p-4 hover:shadow-sm transition-shadow duration-200 bg-white border-gray-200 rounded-2xl overflow-hidden">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
          <User className="w-5 h-5 text-orange-600" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-sm line-clamp-1">{name}</h3>
          <p className="text-xs text-gray-500 line-clamp-1">{email}</p>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">Joined {date}</span>
      </div>
    </Card>
  )
}

