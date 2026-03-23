'use server'

import { createClient } from '@/lib/supabase-server'

export async function requestMagicLink(email: string, sessionId?: string) {
  try {
    console.log('[v0] === MAGIC LINK REQUEST STARTED ===')
    console.log('[v0] User email input:', email)
    console.log('[v0] Session ID:', sessionId)
    console.log('[v0] Email lowercase:', email.toLowerCase())
    
    const supabase = await createClient()

    // Step 1: Check if email exists in members table
    console.log('[v0] Checking if email exists in members table:', email.toLowerCase())
    const { data: member, error: memberError } = await supabase
      .from('members')
      .select('id, name')
      .eq('email', email.toLowerCase())
      .single()

    if (memberError || !member) {
      console.log('[v0] ❌ Email NOT found in members table:', email)
      console.log('[v0] Error:', memberError)
      return {
        success: false,
        error: 'This email is not registered with Team Dose-T.',
      }
    }

    console.log('[v0] ✅ Email FOUND in members table')
    console.log('[v0] Member ID:', member.id)
    console.log('[v0] Member Name:', member.name)

    // Step 1.5: If sessionId provided, create login session record
    if (sessionId) {
      console.log('[v0] Creating login session record...')
      const { error: sessionError } = await supabase
        .from('login_sessions')
        .insert({
          session_id: sessionId,
          member_id: member.id,
          email: email.toLowerCase(),
          device_info: navigator?.userAgent || 'Unknown Device',
          status: 'pending',
          expires_at: new Date(Date.now() + 15 * 60 * 1000).toISOString(), // 15 minutes
        })

      if (sessionError) {
        console.error('[v0] Error creating login session:', sessionError)
        // Don't fail the magic link just because session creation failed
      } else {
        console.log('[v0] ✅ Login session created')
      }
    }

    // Step 2: Send magic link using Supabase Auth
    console.log('[v0] === SENDING MAGIC LINK ===')
    console.log('[v0] Callback URL:', `${(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000').replace(/\/$/, '')}/auth/verify-link?session_id=${sessionId}`)
    console.log('[v0] Sending magic login link to:', email.toLowerCase())
    
    const { data, error } = await supabase.auth.signInWithOtp({
      email: email.toLowerCase(),
      options: {
        emailRedirectTo: `${(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000').replace(/\/$/, '')}/auth/verify-link?session_id=${sessionId}`,
        shouldCreateUser: false,
      }
    })

    if (error) {
      console.error('[v0] Supabase auth error:', error)
      throw error
    }

    console.log('[v0] ✅ Magic link sent successfully to:', email.toLowerCase())
    console.log('[v0] === MAGIC LINK REQUEST COMPLETED ===')

    return {
      success: true,
      message: 'Check your email for the login link',
    }
  } catch (error: any) {
    console.error('[v0] === MAGIC LINK REQUEST FAILED ===')
    console.error('[v0] Error message:', error.message)
    console.error('[v0] Error code:', error.code)
    console.error('[v0] Full error:', error)
    console.error('[v0] NEXT_PUBLIC_APP_URL:', process.env.NEXT_PUBLIC_APP_URL)

    if (error.code === 'over_email_send_rate_limit') {
      console.error('[v0] ❌ TOO MANY REQUESTS - RATE LIMITED')
      return {
        success: false,
        error: 'Too many requests. Please wait a few minutes before trying again.',
      }
    }

    if (error.status === 429) {
      console.error('[v0] ❌ RATE LIMIT EXCEEDED')
      return {
        success: false,
        error: 'Too many requests. Please try again later.',
      }
    }

    return {
      success: false,
      error: 'Failed to send login link. Please try again.',
    }
  }
}

export async function handleMagicLinkCallback(email: string) {
  try {
    const supabase = await createClient()

    console.log('[v0] Handling magic link callback for:', email)

    // Check if email exists in members table
    const { data: member } = await supabase
      .from('members')
      .select('id, name')
      .eq('email', email.toLowerCase())
      .single()

    if (!member) {
      console.log('[v0] Member not found during callback:', email)
      return {
        success: false,
        error: 'Member not found',
      }
    }

    console.log('[v0] Member authenticated via magic link:', member.id)

    return {
      success: true,
      memberId: member.id,
      memberName: member.name,
      email: email.toLowerCase(),
    }
  } catch (error: any) {
    console.error('[v0] Magic link callback error:', error)
    return {
      success: false,
      error: 'Authentication failed. Please try again.',
    }
  }
}


