import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const sessionId = request.nextUrl.searchParams.get('sessionId')

    if (!sessionId) {
      console.error('[v0] Missing sessionId in check-session')
      return NextResponse.json(
        { error: 'Missing sessionId' },
        { status: 400 }
      )
    }

    console.log('[v0] Checking session verification status:', sessionId)

    // Create Supabase client with Service Role Key to bypass RLS
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      process.env.SUPABASE_SERVICE_ROLE_KEY || ''
    )

    // Get the login session
    const { data: session, error } = await supabase
      .from('login_sessions')
      .select('verified, expires_at, email, device_name, created_at')
      .eq('session_id', sessionId)
      .single()

    if (error || !session) {
      console.error('[v0] Error fetching session:', error)
      return NextResponse.json(
        { error: 'Session not found' },
        { status: 404 }
      )
    }

    // Check if session has expired
    const expiresAt = new Date(session.expires_at)
    const now = new Date()
    const isExpired = now > expiresAt

    if (isExpired) {
      console.log('[v0] Session expired:', sessionId)
      return NextResponse.json({
        status: 'expired',
        verified: false,
        message: 'This login session has expired. Please request a new login link.',
      })
    }

    console.log('[v0] Session verified status:', session.verified)
    return NextResponse.json({
      status: session.verified ? 'verified' : 'pending',
      verified: session.verified,
      email: session.email,
      deviceName: session.device_name,
      createdAt: session.created_at,
      expiresAt: session.expires_at,
    })
  } catch (err) {
    console.error('[v0] Error in check-session:', err)
    return NextResponse.json(
      { error: 'Internal server error', details: String(err) },
      { status: 500 }
    )
  }
}

