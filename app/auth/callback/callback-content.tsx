'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { handleMagicLinkCallback } from '@/app/actions/auth'
import { Card } from '@/components/ui/card'
import { Spinner } from '@/components/ui/spinner'

export function CallbackContent() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const handleCallback = async () => {
      try {
        console.log('[v0] === MAGIC LINK CALLBACK INITIATED ===')
        console.log('[v0] Current URL:', window.location.href)

        const supabase = createClient()

        // When user clicks magic link, Supabase automatically creates the session
        // We just need to wait a moment and then check if the session exists
        console.log('[v0] Checking for active session...')
        
        // Wait a brief moment for Supabase to process the session
        await new Promise(resolve => setTimeout(resolve, 500))

        const { data: { session }, error: sessionError } = await supabase.auth.getSession()

        console.log('[v0] Session check result:', { 
          hasSession: !!session,
          userEmail: session?.user?.email,
          error: sessionError?.message
        })

        if (sessionError || !session) {
          console.error('[v0] ❌ No active session found')
          if (sessionError) console.error('[v0] Session error:', sessionError.message)
          setError('Invalid login link. Please try again.')
          setLoading(false)
          return
        }

        const userEmail = session.user.email
        if (!userEmail) {
          console.error('[v0] ❌ Session exists but no user email')
          setError('Invalid login link. Please try again.')
          setLoading(false)
          return
        }

        console.log('[v0] ✅ Valid session established for:', userEmail)

        // Get sessionId from localStorage
        const sessionId = localStorage.getItem('sessionId')
        console.log('[v0] Retrieved session ID:', sessionId?.slice(0, 8) + '...')

        // Mark the login session as verified if sessionId exists
        if (sessionId) {
          try {
            const response = await fetch('/api/auth/update-session', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                sessionId,
                status: 'verified',
              }),
            })

            if (!response.ok) {
              console.error('[v0] Error updating session verification')
            } else {
              console.log('[v0] ✅ Session marked as verified')
            }
          } catch (err) {
            console.error('[v0] Error updating session:', err)
          }
        }

        // Verify membership in members table
        console.log('[v0] Verifying membership...')
        const authResult = await handleMagicLinkCallback(userEmail)

        if (authResult.success) {
          console.log('[v0] ✅ Member verified successfully')
          console.log('[v0] Member ID:', authResult.memberId)
          console.log('[v0] Member Name:', authResult.memberName)
          
          // Store member details in sessionStorage
          sessionStorage.setItem('memberEmail', userEmail)
          sessionStorage.setItem('memberName', authResult.memberName || 'Athlete')
          sessionStorage.setItem('memberId', authResult.memberId)

          // Clear the email and session from localStorage
          window.localStorage.removeItem('emailForSignIn')
          window.localStorage.removeItem('sessionId')
          window.localStorage.removeItem('deviceName')

          console.log('[v0] ✅ Session data stored')
          console.log('[v0] === REDIRECTING TO DASHBOARD ===')

          // Redirect to dashboard
          router.push('/dashboard')
        } else {
          console.error('[v0] ❌ Member verification failed:', authResult.error)
          setError(authResult.error || 'Authentication failed. Please try again.')
          setLoading(false)
        }
      } catch (err: any) {
        console.error('[v0] === CALLBACK ERROR ===')
        console.error('[v0] Error message:', err.message)
        console.error('[v0] Full error:', err)
        setError('Invalid login link. Please try again.')
        setLoading(false)
      }
    }

    handleCallback()
  }, [router])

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
        {loading ? (
          <div className="flex flex-col items-center gap-4">
            <Spinner className="h-8 w-8" />
            <div>
              <h2 className="text-lg font-semibold text-center mb-2">Signing you in...</h2>
              <p className="text-sm text-muted-foreground text-center">
                Please wait while we verify your email.
              </p>
            </div>
          </div>
        ) : error ? (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-center text-destructive mb-2">
                Authentication Failed
              </h2>
              <p className="text-sm text-muted-foreground text-center">{error}</p>
            </div>
            <button
              onClick={() => router.push('/')}
              className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
            >
              Back to Login
            </button>
          </div>
        ) : null}
      </Card>
    </div>
  )
}

