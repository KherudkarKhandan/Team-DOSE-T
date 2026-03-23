import { createAdminClient } from '@/lib/supabase-admin'
import bcrypt from 'bcryptjs'

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json()

    if (!email || !password) {
      return Response.json(
        { error: 'Email and password required' },
        { status: 400 }
      )
    }

    const normalizedEmail = email.trim().toLowerCase()
    const supabase = createAdminClient()

    // Get the user's profile with stored password hash
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id, password')
      .eq('email', normalizedEmail)
      .maybeSingle()

    if (profileError) {
      console.error('[v0] Profile lookup error:', profileError)
      return Response.json(
        { error: 'Failed to verify credentials' },
        { status: 400 }
      )
    }

    if (!profile) {
      console.error('[v0] No profile found for email:', normalizedEmail)
      return Response.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    // Compare provided password with stored hash
    const passwordMatch = await bcrypt.compare(password, profile.password)

    if (!passwordMatch) {
      console.error('[v0] Password mismatch for:', normalizedEmail)
      return Response.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    console.log('[v0] Login successful for:', normalizedEmail)
    return Response.json({
      success: true,
      userId: profile.id,
      message: 'Login successful',
    })
  } catch (error) {
    console.error('[v0] Verify password error:', error)
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
