// Scoring system for activities
// Running: 1 km = 1 point
// Cycling: 1 km = 0.5 points
// Swimming: 1 km = 3 points
// Strength Training: 1 min = 0.2 points

export type ActivityType = 'Running' | 'Cycling' | 'Swimming' | 'Strength Training' | 'Triathlon'

export interface ScoringWeights {
  [key: string]: number
}

const SCORING_WEIGHTS: ScoringWeights = {
  Running: 1,
  Cycling: 0.5,
  Swimming: 3,
  'Strength Training': 0.2,
  Triathlon: 1.5,
}

export function calculatePoints(activityType: string, distance: number, duration?: number): number {
  if (activityType === 'Strength Training' && duration) {
    return duration * SCORING_WEIGHTS['Strength Training']
  }
  const weight = SCORING_WEIGHTS[activityType] || 1
  return distance * weight
}

export function getBadges(stats: {
  totalPoints: number
  totalActivities: number
  streakDays: number
  runningPoints: number
  cyclingPoints: number
  swimmingPoints: number
}): string[] {
  const badges = []

  // Consistent badge (5+ activities)
  if (stats.totalActivities >= 5) badges.push('Consistent')

  // Runner Pro (50+ running points)
  if (stats.runningPoints >= 50) badges.push('Runner Pro')

  // Cyclist (50+ cycling points)
  if (stats.cyclingPoints >= 50) badges.push('Cyclist')

  // Swimmer (30+ swimming points)
  if (stats.swimmingPoints >= 30) badges.push('Swimmer')

  // Elite Performer (200+ total points)
  if (stats.totalPoints >= 200) badges.push('Elite Performer')

  return badges
}

export function getStreakBadgeIcon(badge: string): string {
  switch (badge) {
    case 'Consistent':
      return '🔥'
    case 'Runner Pro':
      return '🏃'
    case 'Cyclist':
      return '🚴'
    case 'Swimmer':
      return '🏊'
    case 'Elite Performer':
      return '🏆'
    default:
      return '⭐'
  }
}
