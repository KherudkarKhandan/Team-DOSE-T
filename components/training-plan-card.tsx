'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, Target, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export interface TrainingPlanCardProps {
  id: string
  name: string
  description: string
  level: 'beginner' | 'intermediate' | 'advanced'
  duration_weeks: number
  goal: string
  phase_count?: number
}

export function TrainingPlanCard({
  id,
  name,
  description,
  level,
  duration_weeks,
  goal,
  phase_count = 0,
}: TrainingPlanCardProps) {
  const getLevelColor = () => {
    switch (level) {
      case 'beginner':
        return 'bg-green-100 text-green-800'
      case 'intermediate':
        return 'bg-blue-100 text-blue-800'
      case 'advanced':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getDurationInMonths = Math.ceil(duration_weeks / 4.33)

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2">{name}</CardTitle>
            <Badge className={getLevelColor()} variant="secondary">
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </Badge>
          </div>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <Target className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">{goal}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">
              {duration_weeks} weeks ({getDurationInMonths} months)
            </span>
          </div>
          {phase_count > 0 && (
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">{phase_count} training phases</span>
            </div>
          )}
        </div>
        <Link href={`/dashboard/training-plans/${id}`}>
          <Button className="w-full" variant="default">
            View Plan
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
