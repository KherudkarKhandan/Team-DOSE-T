import { createClient } from '@/lib/supabase-server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { sessionId, email, deviceName, expiresAt } = await request.json()

    if (!sessionId || !email) {
      console.error('[v0] Missing required fields in create-session')
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    console.log('[v0] Creating login session for:', email.toLowerCase())

    const supabase = await createClient()

    // Insert the login session
    const { error, data } = await supabase
      .from('login_sessions')
      .insert({
        session_id: sessionId,
        email: email.toLowerCase(),
        device_name: deviceName,
        expires_at: expiresAt,
        verified: false,
      })
      .select()

    if (error) {
      console.error('[v0] Error creating session:', error)
      return NextResponse.json(
        { error: 'Failed to create session', details: error.message },
        { status: 500 }
      )
    }

    console.log('[v0] Login session created successfully:', sessionId)
    return NextResponse.json({ success: true, data })
  } catch (err) {
    console.error('[v0] Error in create-session:', err)
    return NextResponse.json(
      { error: 'Internal server error', details: String(err) },
      { status: 500 }
    )
  }
}

