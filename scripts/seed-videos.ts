import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

const trainingVideos = [
  { title: 'Morning Flow', description: 'Start your day with a gentle flow to build flexibility and calm your mind.', category: 'flexibility', youtube_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { title: 'HIIT Training', description: 'High-intensity interval training for maximum calorie burn.', category: 'cardio', youtube_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { title: 'Strength Workout', description: 'Complete strength training session with dumbbells.', category: 'strength', youtube_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
]

async function seedTrainingVideos() {
  try {
    if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
      console.error('[v0] Missing Supabase credentials')
      process.exit(1)
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY)

    console.log('[v0] Starting to seed training videos...')
    console.log(`[v0] Total videos to insert: ${trainingVideos.length}`)

    const { error } = await supabase
      .from('training_videos')
      .insert(trainingVideos)

    if (error) {
      console.error('[v0] Error inserting videos:', error)
      process.exit(1)
    }

    console.log('[v0] Successfully seeded all training videos!')
    process.exit(0)
  } catch (err) {
    console.error('[v0] Unexpected error:', err)
    process.exit(1)
  }
}

seedTrainingVideos()
