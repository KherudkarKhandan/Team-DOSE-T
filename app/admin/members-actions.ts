'use server'

import { createClient as createServerClient } from '@/lib/supabase-server'
import { createAdminClient } from '@/lib/supabase-admin'

export async function addMember(data: { name: string; email: string }) {
  try {
    console.log('[v0] === ADDING MEMBER ===')
    console.log('[v0] Adding member:', data.email)

    // Use admin client for member creation instead of session
    // This allows the function to work even when called without user session
    const adminSupabase = createAdminClient()
    
    console.log('[v0] Step 1: Inserting member into database...')
    
    const { data: memberData, error: memberError } = await adminSupabase
      .from('members')
      .insert({
        email: data.email.toLowerCase(),
        name: data.name,
      })
      .select()

    if (memberError) {
      console.error('[v0] Failed to insert member:', memberError)
      return {
        success: false,
        error: 'Failed to create member in database',
      }
    }

    console.log('[v0] ✅ Member inserted:', memberData?.[0]?.id)

    // Step 2: Create auth user using admin client with service role key
    console.log('[v0] Step 2: Creating user in Supabase Auth...')
    
    try {
      console.log('[v0] Step 2a: Checking if admin.createUser is available...')
      console.log('[v0] adminSupabase.auth exists:', !!adminSupabase.auth)
      console.log('[v0] adminSupabase.auth.admin exists:', !!adminSupabase.auth.admin)
      console.log('[v0] adminSupabase.auth.admin.createUser exists:', !!adminSupabase.auth.admin?.createUser)
      
      console.log('[v0] Step 2b: Calling admin.createUser...')
      
      const createUserResponse = await adminSupabase.auth.admin.createUser({
        email: data.email.toLowerCase(),
        email_confirm: true,
        user_metadata: {
          name: data.name,
        },
      })
      
      console.log('[v0] Step 2c: Response received:', !!createUserResponse)
      
      const { data: authUser, error: authError } = createUserResponse

      if (authError) {
        // If user already exists, that's okay - member was still created
        if (authError.message?.includes('already exists')) {
          console.log('[v0] ℹ️ User already exists in auth')
        } else {
          console.error('[v0] FAILED to create auth user:', authError.message)
          console.error('[v0] Auth error status:', authError?.status)
          throw new Error(`Auth user creation failed: ${authError.message}`)
        }
      } else {
        console.log('[v0] ✅ User created in Supabase Auth:', authUser?.user?.id)
      }
    } catch (authErr: any) {
      console.error('[v0] EXCEPTION creating auth user:', authErr.message)
      console.error('[v0] Full error:', authErr)
      throw new Error(`Failed to create auth user: ${authErr.message}`)
    }

    console.log('[v0] === MEMBER CREATION COMPLETED ===')

    return {
      success: true,
      data: memberData?.[0],
      message: 'Member and auth user created successfully',
    }
  } catch (error: any) {
    console.error('[v0] === ERROR IN ADDMEMBER ===')
    console.error('[v0] Error:', error.message)
    
    // If member was created but auth failed, we have a partial success
    // This is still an error state that needs to be reported
    return {
      success: false,
      error: error.message || 'Failed to add member',
    }
  }
}

export async function updateMember(id: string, data: { name: string; email: string }) {
  try {
    console.log('[v0] Updating member:', id)
    
    const supabase = await createServerClient()

    const { error } = await supabase
      .from('members')
      .update({
        name: data.name,
        email: data.email.toLowerCase(),
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)

    if (error) throw error

    console.log('[v0] ✅ Member updated:', id)
    return { success: true }
  } catch (error: any) {
    console.error('[v0] Failed to update member:', error)
    return { success: false, error: error.message }
  }
}

export async function deleteMember(id: string) {
  try {
    console.log('[v0] Deleting member:', id)
    
    const adminSupabase = createAdminClient()

    // Step 1: Get member details (including email) before deleting
    console.log('[v0] Step 1: Fetching member details...')
    const { data: memberData, error: fetchError } = await adminSupabase
      .from('members')
      .select('email, id')
      .eq('id', id)
      .single()

    if (fetchError || !memberData) {
      console.error('[v0] Failed to fetch member:', fetchError)
      throw new Error('Member not found')
    }

    const memberEmail = memberData.email
    console.log('[v0] Member email found:', memberEmail)

    // Step 2: Delete from members table using ADMIN client to bypass RLS
    console.log('[v0] Step 2: Deleting from members table using admin client...')
    const { error: deleteError } = await adminSupabase
      .from('members')
      .delete()
      .eq('id', id)

    if (deleteError) {
      console.error('[v0] Failed to delete from members table:', deleteError)
      throw deleteError
    }

    console.log('[v0] ✅ Member deleted from members table:', id)

    // Step 3: Delete auth user by finding user ID first
    console.log('[v0] Step 3: Deleting auth user...')
    try {
      // First, find the user by email to get their UUID
      console.log('[v0] Finding user ID for email:', memberEmail)
      const { data: authUsers, error: listError } = await adminSupabase.auth.admin.listUsers()

      if (listError) {
        console.error('[v0] Failed to list users:', listError.message)
      } else {
        // Find the user with matching email
        const userToDelete = authUsers?.users?.find(u => u.email?.toLowerCase() === memberEmail.toLowerCase())
        
        if (userToDelete?.id) {
          console.log('[v0] Found user ID:', userToDelete.id)
          
          // Now delete using the UUID
          const { error: authError } = await adminSupabase.auth.admin.deleteUser(userToDelete.id)

          if (authError) {
            console.error('[v0] Failed to delete auth user:', authError.message)
          } else {
            console.log('[v0] ✅ Auth user deleted:', memberEmail)
          }
        } else {
          console.log('[v0] ℹ️ No auth user found with email:', memberEmail)
        }
      }
    } catch (authErr: any) {
      console.error('[v0] Exception deleting auth user:', authErr.message)
      // Non-critical error - member was already deleted from members table
    }

    console.log('[v0] === MEMBER FULLY DELETED ===')
    return { success: true }
  } catch (error: any) {
    console.error('[v0] Failed to delete member:', error)
    return { success: false, error: error.message }
  }
}

export async function getMembers() {
  try {
    const supabase = await createServerClient()

    const { data, error } = await supabase
      .from('members')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error

    return { success: true, data: data || [] }
  } catch (error: any) {
    console.error('[v0] Failed to fetch members:', error)
    return { success: false, data: [], error: error.message }
  }
}
