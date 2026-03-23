import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { sessionId } = await request.json()

    if (!sessionId) {
      console.error('[v0] Missing sessionId in verify-session request')
      return NextResponse.json(
        { error: 'Missing sessionId' },
        { status: 400 }
      )
    }

    console.log('[v0] Verifying session:', sessionId)

    // Create Supabase client with Service Role Key to bypass RLS
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      process.env.SUPABASE_SERVICE_ROLE_KEY || ''
    )

    // Update the login session as verified
    const { error, data } = await supabase
      .from('login_sessions')
      .update({
        verified: true,
        verified_at: new Date().toISOString(),
      })
      .eq('session_id', sessionId)
      .select()

    if (error) {
      console.error('[v0] Error updating session verification:', error)
      return NextResponse.json(
        { error: 'Failed to verify session', details: error.message },
        { status: 500 }
      )
    }

    console.log('[v0] Session verified successfully:', sessionId)
    return NextResponse.json({ success: true, data })
  } catch (err) {
    console.error('[v0] Error in verify-session:', err)
    return NextResponse.json(
      { error: 'Internal server error', details: String(err) },
      { status: 500 }
    )
  }
}
