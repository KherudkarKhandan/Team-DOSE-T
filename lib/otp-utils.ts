import { createClient } from '@/lib/supabase-client'

// Generate a 6-digit OTP
export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

// Send OTP to email (mock - in production use a service like Resend or SendGrid)
export async function sendOTPEmail(email: string, otp: string): Promise<boolean> {
  try {
    // In production, integrate with email service
    // For now, we'll just log it to console (client-side) or use a server action
    console.log(`[v0] OTP for ${email}: ${otp}`)
    return true
  } catch (error) {
    console.error('[v0] Failed to send OTP:', error)
    return false
  }
}

// Store OTP in database
export async function storeOTP(email: string, otp: string): Promise<boolean> {
  const supabase = createClient()
  
  try {
    // Delete any existing unverified OTPs for this email
    await supabase
      .from('otp_verifications')
      .delete()
      .eq('email', email.toLowerCase())
      .is('verified_at', null)

    // Create new OTP record (expires in 10 minutes)
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString()
    
    const { error } = await supabase
      .from('otp_verifications')
      .insert({
        email: email.toLowerCase(),
        otp_code: otp,
        expires_at: expiresAt,
        attempt_count: 0,
      })

    if (error) {
      console.error('[v0] Failed to store OTP:', error)
      return false
    }

    return true
  } catch (err) {
    console.error('[v0] OTP storage error:', err)
    return false
  }
}

// Verify OTP
export async function verifyOTP(email: string, otp: string): Promise<{ valid: boolean; memberId?: string }> {
  const supabase = createClient()

  try {
    const { data, error } = await supabase
      .from('otp_verifications')
      .select('*')
      .eq('email', email.toLowerCase())
      .eq('otp_code', otp)
      .is('verified_at', null)
      .single()

    if (error || !data) {
      return { valid: false }
    }

    // Check if OTP is expired
    const expiryTime = new Date(data.expires_at).getTime()
    const currentTime = Date.now()

    if (currentTime > expiryTime) {
      return { valid: false }
    }

    // Mark OTP as verified
    await supabase
      .from('otp_verifications')
      .update({ verified_at: new Date().toISOString() })
      .eq('id', data.id)

    // Check if member exists in members table
    const { data: member } = await supabase
      .from('members')
      .select('id, name')
      .eq('email', email.toLowerCase())
      .single()

    return { 
      valid: true, 
      memberId: member?.id 
    }
  } catch (err) {
    console.error('[v0] OTP verification error:', err)
    return { valid: false }
  }
}

// Cleanup expired OTPs
export async function cleanupExpiredOTPs(): Promise<void> {
  const supabase = createClient()

  try {
    await supabase
      .from('otp_verifications')
      .delete()
      .lt('expires_at', new Date().toISOString())
  } catch (err) {
    console.error('[v0] Cleanup error:', err)
  }
}
