'use server'

import { createAdminClient } from '@/lib/supabase-admin'

export async function deleteActivity(activityId: string) {
  try {
    console.log('[v0] Deleting activity:', activityId)
    
    const adminSupabase = createAdminClient()

    // Delete from activities table using admin client to bypass RLS
    const { error } = await adminSupabase
      .from('activities')
      .delete()
      .eq('id', activityId)

    if (error) {
      console.error('[v0] Failed to delete activity:', error)
      throw error
    }

    console.log('[v0] ✅ Activity deleted:', activityId)
    return { success: true }
  } catch (error: any) {
    console.error('[v0] Error deleting activity:', error.message)
    return { success: false, error: error.message }
  }
}

export async function updateActivity(
  activityId: string,
  data: {
    activity_type: string
    distance: number
    duration: number | null
    date: string
  }
) {
  try {
    console.log('[v0] Updating activity:', activityId)
    
    const adminSupabase = createAdminClient()

    const { error } = await adminSupabase
      .from('activities')
      .update(data)
      .eq('id', activityId)

    if (error) {
      console.error('[v0] Failed to update activity:', error)
      throw error
    }

    console.log('[v0] ✅ Activity updated:', activityId)
    return { success: true }
  } catch (error: any) {
    console.error('[v0] Error updating activity:', error.message)
    return { success: false, error: error.message }
  }
}
