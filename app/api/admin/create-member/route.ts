import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { name, email } = await request.json()

    // Get the requester's email from the request header
    const requesterEmail = request.headers.get('x-requester-email')

    console.log('[v0] === API: CREATE MEMBER ===')
    console.log('[v0] Requester:', requesterEmail)
    console.log('[v0] Creating member:', email)

    // Security check: Only allow specific admin emails
    const allowedAdmins = ['prashantnraut@gmail.com', 'soni.bochkare@gmail.com']
    if (!requesterEmail || !allowedAdmins.includes(requesterEmail.toLowerCase())) {
      console.error('[v0] Unauthorized attempt:', requesterEmail)
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Validate inputs
    if (!email || !name) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create Supabase client with service role key
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

    if (!supabaseUrl || !serviceRoleKey) {
      console.error('[v0] Missing Supabase credentials')
      return NextResponse.json(
        { error: 'Server misconfiguration' },
        { status: 500 }
      )
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })

    console.log('[v0] Step 1: Inserting member into database...')

    // Step 1: Insert into members table
    const { data: memberData, error: memberError } = await supabase
      .from('members')
      .insert({
        email: email.toLowerCase(),
        name: name,
      })
      .select()

    if (memberError) {
      console.error('[v0] Failed to insert member:', memberError)
      return NextResponse.json(
        { error: 'Failed to create member' },
        { status: 400 }
      )
    }

    console.log('[v0] ✅ Member inserted:', memberData?.[0]?.id)

    console.log('[v0] Step 2: Creating user in Supabase Auth...')

    // Step 2: Create auth user using admin API
    const { data: authUser, error: authError } = await supabase.auth.admin.createUser({
      email: email.toLowerCase(),
      email_confirm: true,
      user_metadata: {
        name: name,
      },
    })

    if (authError) {
      // If user already exists, that's okay - member was still created
      if (authError.message?.includes('already exists')) {
        console.log('[v0] ℹ️ User already exists in auth')
      } else {
        console.error('[v0] Failed to create auth user:', authError)
        // Still return success since member was created
      }
    } else {
      console.log('[v0] ✅ User created in Supabase Auth:', authUser?.user?.id)
    }

    console.log('[v0] === MEMBER CREATED SUCCESSFULLY ===')

    return NextResponse.json({
      success: true,
      message: 'Member created successfully',
      member: memberData?.[0],
    })
  } catch (error: any) {
    console.error('[v0] === ERROR IN CREATE MEMBER API ===')
    console.error('[v0] Error:', error.message)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
