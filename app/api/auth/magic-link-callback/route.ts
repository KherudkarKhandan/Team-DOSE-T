import { createClient } from '@/lib/supabase-server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      )
    }

    console.log('[v0] Magic link callback for:', email.toLowerCase())

    const supabase = await createClient()

    // Check if user is a member
    const { data: member, error: memberError } = await supabase
      .from('members')
      .select('id, name')
      .eq('email', email.toLowerCase())
      .single()

    if (memberError || !member) {
      console.error('[v0] Member not found:', memberError)
      return NextResponse.json(
        { error: 'Not a registered member' },
        { status: 401 }
      )
    }

    console.log('[v0] ✅ Member verified:', member.name)

    // Store member info in session storage (will be handled by client)
    return NextResponse.json({
      success: true,
      memberId: member.id,
      memberName: member.name,
      email: email.toLowerCase(),
    })
  } catch (err) {
    console.error('[v0] Error in magic-link-callback:', err)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
