'use server'

import { createClient as createServerClient } from '@/lib/supabase-server'

// ============== TRAINING VIDEOS ==============

const VALID_CATEGORIES = ['Yoga', 'Cardio', 'Calisthenics', 'Plyometrics', 'Breathing Exercises', 'Warm-up', 'Cool-down', 'Strength']

export async function addTrainingVideo(data: {
  title: string
  category: string
  youtube_url: string
  description: string
}) {
  try {
    // Validate category
    if (!VALID_CATEGORIES.includes(data.category)) {
      const error = `Invalid category: "${data.category}". Must be one of: ${VALID_CATEGORIES.join(', ')}`
      console.error('[v0] Validation error:', error)
      return { success: false, error }
    }

    console.log('[v0] Adding training video:', data.title, 'Category:', data.category)
    const supabase = await createServerClient()

    const { data: result, error } = await supabase
      .from('training_videos')
      .insert([data])
      .select()

    if (error) {
      console.error('[v0] Failed to add video:', error)
      throw error
    }

    console.log('[v0] ✅ Video added:', result?.[0]?.id)
    return { success: true, data: result?.[0] }
  } catch (error: any) {
    console.error('[v0] Error adding video:', error.message)
    return { success: false, error: error.message }
  }
}

export async function updateTrainingVideo(
  id: string,
  data: {
    title: string
    category: string
    youtube_url: string
    description: string
  }
) {
  try {
    // Validate category
    if (!VALID_CATEGORIES.includes(data.category)) {
      const error = `Invalid category: "${data.category}". Must be one of: ${VALID_CATEGORIES.join(', ')}`
      console.error('[v0] Validation error:', error)
      return { success: false, error }
    }

    console.log('[v0] Updating training video:', id)
    const supabase = await createServerClient()

    const { error } = await supabase.from('training_videos').update(data).eq('id', id)

    if (error) {
      console.error('[v0] Failed to update video:', error)
      throw error
    }

    console.log('[v0] ✅ Video updated:', id)
    return { success: true }
  } catch (error: any) {
    console.error('[v0] Error updating video:', error.message)
    return { success: false, error: error.message }
  }
}

export async function deleteTrainingVideo(id: string) {
  try {
    console.log('[v0] Deleting training video:', id)
    const supabase = await createServerClient()

    const { error } = await supabase.from('training_videos').delete().eq('id', id)

    if (error) {
      console.error('[v0] Failed to delete video:', error)
      throw error
    }

    console.log('[v0] ✅ Video deleted:', id)
    return { success: true }
  } catch (error: any) {
    console.error('[v0] Error deleting video:', error.message)
    return { success: false, error: error.message }
  }
}

// ============== EVENTS ==============

export async function addEvent(data: {
  title: string
  location: string
  event_date: string
  description: string
  registration_url: string
}) {
  try {
    console.log('[v0] Adding event:', data.title)
    const supabase = await createServerClient()

    const { data: result, error } = await supabase
      .from('events')
      .insert([data])
      .select()

    if (error) {
      console.error('[v0] Failed to add event:', error)
      throw error
    }

    console.log('[v0] ✅ Event added:', result?.[0]?.id)
    return { success: true, data: result?.[0] }
  } catch (error: any) {
    console.error('[v0] Error adding event:', error.message)
    return { success: false, error: error.message }
  }
}

export async function updateEvent(
  id: string,
  data: {
    title: string
    location: string
    event_date: string
    description: string
    registration_url: string
  }
) {
  try {
    console.log('[v0] Updating event:', id)
    const supabase = await createServerClient()

    const { error } = await supabase.from('events').update(data).eq('id', id)

    if (error) {
      console.error('[v0] Failed to update event:', error)
      throw error
    }

    console.log('[v0] ✅ Event updated:', id)
    return { success: true }
  } catch (error: any) {
    console.error('[v0] Error updating event:', error.message)
    return { success: false, error: error.message }
  }
}

export async function deleteEvent(id: string) {
  try {
    console.log('[v0] Deleting event:', id)
    const supabase = await createServerClient()

    const { error } = await supabase.from('events').delete().eq('id', id)

    if (error) {
      console.error('[v0] Failed to delete event:', error)
      throw error
    }

    console.log('[v0] ✅ Event deleted:', id)
    return { success: true }
  } catch (error: any) {
    console.error('[v0] Error deleting event:', error.message)
    return { success: false, error: error.message }
  }
}

// ============== COACH MESSAGES ==============

export async function addCoachMessage(data: {
  title: string
  content: string
}) {
  try {
    console.log('[v0] Adding coach message:', data.title)
    const supabase = await createServerClient()

    const { data: result, error } = await supabase
      .from('coach_messages')
      .insert([data])
      .select()

    if (error) {
      console.error('[v0] Failed to add message:', error)
      throw error
    }

    console.log('[v0] ✅ Message added:', result?.[0]?.id)
    return { success: true, data: result?.[0] }
  } catch (error: any) {
    console.error('[v0] Error adding message:', error.message)
    return { success: false, error: error.message }
  }
}

export async function updateCoachMessage(
  id: string,
  data: {
    title: string
    content: string
  }
) {
  try {
    console.log('[v0] Updating coach message:', id)
    const supabase = await createServerClient()

    const { error } = await supabase.from('coach_messages').update(data).eq('id', id)

    if (error) {
      console.error('[v0] Failed to update message:', error)
      throw error
    }

    console.log('[v0] ✅ Message updated:', id)
    return { success: true }
  } catch (error: any) {
    console.error('[v0] Error updating message:', error.message)
    return { success: false, error: error.message }
  }
}

export async function deleteCoachMessage(id: string) {
  try {
    console.log('[v0] Deleting coach message:', id)
    const supabase = await createServerClient()

    const { error } = await supabase.from('coach_messages').delete().eq('id', id)

    if (error) {
      console.error('[v0] Failed to delete message:', error)
      throw error
    }

    console.log('[v0] ✅ Message deleted:', id)
    return { success: true }
  } catch (error: any) {
    console.error('[v0] Error deleting message:', error.message)
    return { success: false, error: error.message }
  }
}

// ============== ADMIN EMAILS ==============

export async function getAdminEmails() {
  try {
    const supabase = await createServerClient()
    
    const { data, error } = await supabase
      .from('admin_emails')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error

    return { success: true, data: data || [] }
  } catch (error: any) {
    console.error('[v0] Error fetching admin emails:', error)
    return { success: false, error: error.message }
  }
}

export async function addAdminEmail(email: string, name?: string) {
  try {
    const supabase = await createServerClient()
    
    // Check if already an admin
    const { data: existing } = await supabase
      .from('admin_emails')
      .select('id')
      .eq('email', email.toLowerCase())
      .single()

    if (existing) {
      return { success: false, error: 'This email is already an admin' }
    }

    const { data, error } = await supabase
      .from('admin_emails')
      .insert([{ email: email.toLowerCase(), created_by: email }])
      .select()

    if (error) throw error

    console.log('[v0] Admin email added:', email)
    return { success: true, data: data?.[0] }
  } catch (error: any) {
    console.error('[v0] Error adding admin email:', error)
    return { success: false, error: error.message }
  }
}

export async function removeAdminEmail(id: string) {
  try {
    const supabase = await createServerClient()
    
    const { error } = await supabase
      .from('admin_emails')
      .delete()
      .eq('id', id)

    if (error) throw error

    console.log('[v0] Admin email removed:', id)
    return { success: true }
  } catch (error: any) {
    console.error('[v0] Error removing admin email:', error)
    return { success: false, error: error.message }
  }
}
