import { createAdminClient } from '@/lib/supabase-admin'
import bcrypt from 'bcryptjs'

export async function POST(req: Request) {
  try {
    const { email, password, dob, weight, height } = await req.json()

    if (!email || !password || !dob || !weight || !height) {
      return Response.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const normalizedEmail = email.trim().toLowerCase()
    console.log('[v0] Creating user with email:', normalizedEmail)

    const supabase = createAdminClient()

    // Check if member exists
    const { data: existingMember } = await supabase
      .from('members')
      .select('id')
      .eq('email', normalizedEmail)
      .maybeSingle()

    if (!existingMember) {
      console.error('[v0] Email not found in members table')
      return Response.json(
        { error: 'This email is not registered as a member. Please contact support.' },
        { status: 400 }
      )
    }

    console.log('[v0] Member found:', existingMember.id)

    // Check if profile already exists
    const { data: existingProfile } = await supabase
      .from('profiles')
      .select('id')
      .eq('email', normalizedEmail)
      .maybeSingle()

    if (existingProfile) {
      console.log('[v0] Profile already exists, updating password')
      const hashedPassword = await bcrypt.hash(password, 10)
      const { error: updateError } = await supabase
        .from('profiles')
        .update({
          password: hashedPassword,
          updated_at: new Date().toISOString(),
        })
        .eq('email', normalizedEmail)

      if (updateError) {
        console.error('[v0] Error updating profile:', updateError)
        return Response.json(
          { error: 'Failed to update profile' },
          { status: 400 }
        )
      }

      console.log('[v0] Profile password updated')
      return Response.json({
        success: true,
        userId: existingProfile.id,
        message: 'Password updated successfully',
      })
    }

    // Create auth user first - this gets a valid ID in auth.users
    console.log('[v0] Creating auth user...')
    let authUserId: string

    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: normalizedEmail,
      password,
      email_confirm: true,
    })

    if (authError) {
      if (authError.code === 'email_exists' || authError.status === 422) {
        console.log('[v0] Auth user already exists, recovering orphaned user...')
        
        // Fetch the existing auth user by email - use perPage: 1000 to avoid pagination issues
        const { data: listData, error: listError } = await supabase.auth.admin.listUsers({
          perPage: 1000
        })
        
        if (listError) {
          console.error('[v0] Failed to list users:', listError)
          return Response.json(
            { error: 'Failed to retrieve existing account.' },
            { status: 500 }
          )
        }

        const existingUser = listData?.users?.find(
          (u) => u.email?.toLowerCase() === normalizedEmail
        )

        if (!existingUser) {
          console.error('[v0] Could not find user despite email_exists error:', normalizedEmail)
          return Response.json(
            { error: 'User exists in auth but could not be retrieved.' },
            { status: 500 }
          )
        }

        console.log('[v0] Orphaned user recovered:', existingUser.id)

        // Sync their password to what they just entered
        const { error: updateError } = await supabase.auth.admin.updateUserById(
          existingUser.id,
          { password }
        )

        if (updateError) {
          console.error('[v0] Failed to update auth user password:', updateError)
          return Response.json(
            { error: 'Failed to update account.' },
            { status: 500 }
          )
        }

        console.log('[v0] Password synced for existing auth user')
        authUserId = existingUser.id
      } else {
        console.error('[v0] Auth user creation failed:', authError)
        return Response.json(
          { error: authError.message },
          { status: 422 }
        )
      }
    } else {
      authUserId = authData.user.id
      console.log('[v0] Auth user created with ID:', authUserId)
    }

    // Now create profile with the auth user's ID (satisfies FK constraint)
    const hashedPassword = await bcrypt.hash(password, 10)
    const { error: profileError } = await supabase.from('profiles').insert({
      id: authUserId, // Use auth user ID for FK constraint
      email: normalizedEmail,
      password: hashedPassword,
      dob,
      weight: parseFloat(weight),
      height: parseFloat(height),
    })

    if (profileError) {
      console.error('[v0] Profile creation failed:', profileError)
      // Clean up: delete the auth user since profile creation failed
      await supabase.auth.admin.deleteUser(authUserId)
      return Response.json(
        { error: 'Failed to create profile: ' + profileError.message },
        { status: 400 }
      )
    }

    console.log('[v0] Profile created successfully')
    return Response.json({
      success: true,
      userId: authUserId,
      message: 'Account created successfully',
    })
  } catch (error) {
    console.error('[v0] Unexpected error:', error)
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

