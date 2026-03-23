import { createClient } from '@/lib/supabase-server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { sessionId, status } = await request.json()

    if (!sessionId || !status) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Update the login session status
    const { error } = await supabase
      .from('login_sessions')
      .update({
        status,
        verified_at: status === 'verified' ? new Date().toISOString() : null,
      })
      .eq('session_id', sessionId)

    if (error) {
      console.error('[v0] Error updating session:', error)
      return NextResponse.json(
        { error: 'Failed to update session' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[v0] Error in update-session:', err)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
