'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export interface TrainingPhase {
  id?: string
  phase_number: number
  name: string
  description: string
  focus: string
  weekly_mileage?: number
}

export interface TrainingTimelineProps {
  phases: TrainingPhase[]
}

export function TrainingTimeline({ phases }: TrainingTimelineProps) {
  if (phases.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No phases available for this plan
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold mb-6">Training Phases</h3>
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-1 bg-primary/20"></div>

        {/* Phases */}
        <div className="space-y-6">
          {phases.map((phase, index) => (
            <div key={phase.id || index} className="relative pl-16">
              {/* Phase dot */}
              <div className="absolute left-0 top-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary">
                <span className="text-sm font-bold text-primary">{phase.phase_number}</span>
              </div>

              {/* Phase card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">{phase.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{phase.description}</p>

                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">{phase.focus}</Badge>
                    {phase.weekly_mileage && (
                      <Badge variant="secondary">
                        {phase.weekly_mileage} km/week avg
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
