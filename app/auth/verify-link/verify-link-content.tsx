'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { Card } from '@/components/ui/card'
import { Spinner } from '@/components/ui/spinner'
import { CheckCircle2, AlertCircle } from 'lucide-react'

function VerifyLinkContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const supabase = createClient()
  
  const [status, setStatus] = useState<'processing' | 'success' | 'invalid' | 'error'>('processing')
  const [message, setMessage] = useState('Processing verification...')

  useEffect(() => {
    const handleVerification = async () => {
      try {
        console.log('[v0] Magic link clicked')
        console.log('[v0] Session ID from URL:', sessionId)

        // Step 1: Validate session_id exists
        if (!sessionId) {
          console.log('[v0] ❌ No session ID in URL')
          setStatus('invalid')
          setMessage('Invalid or expired link. Please request a new one.')
          return
        }

        // Step 2: Query the login_sessions table for this session
        console.log('[v0] Fetching session from database...')
        const { data, error } = await supabase
          .from('login_sessions')
          .select('*')
          .eq('session_id', sessionId)
          .single()

        console.log('[v0] Session query result:', { data, error })

        // Step 3: Handle database errors or missing data
        if (error || !data) {
          console.error('[v0] ❌ Session not found or error:', error?.message)
          setStatus('invalid')
          setMessage('Invalid or expired link. Please request a new one.')
          return
        }

        console.log('[v0] Session data found:', {
          sessionId: data.session_id,
          email: data.email,
          verified: data.verified,
          createdAt: data.created_at,
          expiresAt: data.expires_at,
        })

        // Step 4: Check if session is actually expired (older than 15 minutes)
        const createdAt = new Date(data.created_at)
        const now = new Date()
        const ageInSeconds = (now.getTime() - createdAt.getTime()) / 1000
        const isExpired = ageInSeconds > 15 * 60 // 15 minutes

        console.log('[v0] Session age:', Math.floor(ageInSeconds), 'seconds')
        console.log('[v0] Is expired:', isExpired)

        if (isExpired) {
          console.log('[v0] ❌ Session has expired')
          setStatus('invalid')
          setMessage('Login link has expired. Please request a new one.')
          return
        }

        // Step 5: If valid, mark session as verified
        console.log('[v0] Marking session as verified...')
        const { error: updateError } = await supabase
          .from('login_sessions')
          .update({
            verified: true,
            verified_at: new Date().toISOString(),
          })
          .eq('session_id', sessionId)

        if (updateError) {
          console.error('[v0] ❌ Error updating verification status:', updateError.message)
          setStatus('error')
          setMessage('Failed to verify session. Please try again.')
          return
        }

        console.log('[v0] ✅ Session marked as verified successfully')

        // Step 6: Show success message
        setStatus('success')
        setMessage('Login verified! Please return to your original device.')
        
      } catch (error: any) {
        console.error('[v0] ❌ Unexpected error:', error.message)
        setStatus('error')
        setMessage('An unexpected error occurred. Please try again.')
      }
    }

    handleVerification()
  }, [sessionId, supabase])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 space-y-6">
        <div className="flex flex-col items-center gap-3 mb-4">
          <img 
            src="/images/team-dose-t-logo.png" 
            alt="Team Dose-T Logo" 
            className="h-16 w-auto"
          />
          <div className="text-center">
            <h1 className="text-xl font-semibold text-foreground">Team Dose-T</h1>
            <p className="text-xs text-muted-foreground">Endurance Training Platform</p>
          </div>
        </div>

        {status === 'processing' && (
          <div className="flex flex-col items-center gap-4">
            <Spinner className="h-8 w-8" />
            <div className="text-center space-y-2">
              <h2 className="text-lg font-semibold">Processing...</h2>
              <p className="text-sm text-muted-foreground">{message}</p>
            </div>
          </div>
        )}

        {status === 'success' && (
          <div className="flex flex-col items-center gap-4">
            <CheckCircle2 className="h-12 w-12 text-secondary" />
            <div className="text-center space-y-2">
              <h2 className="text-lg font-semibold">Login Verified</h2>
              <p className="text-sm text-muted-foreground">{message}</p>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-4">
              Your original device will automatically complete the login in a moment.
            </p>
          </div>
        )}

        {status === 'invalid' && (
          <div className="flex flex-col items-center gap-4">
            <AlertCircle className="h-12 w-12 text-destructive" />
            <div className="text-center space-y-2">
              <h2 className="text-lg font-semibold text-destructive">Invalid Link</h2>
              <p className="text-sm text-muted-foreground">{message}</p>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="flex flex-col items-center gap-4">
            <AlertCircle className="h-12 w-12 text-destructive" />
            <div className="text-center space-y-2">
              <h2 className="text-lg font-semibold text-destructive">Error</h2>
              <p className="text-sm text-muted-foreground">{message}</p>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}

export default VerifyLinkContent
