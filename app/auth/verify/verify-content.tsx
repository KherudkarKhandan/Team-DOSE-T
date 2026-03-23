'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { CheckCircle2, AlertCircle } from 'lucide-react'

export function VerifyContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('sessionId')
  const supabase = createClient()
  
  const [status, setStatus] = useState<'waiting' | 'verified' | 'expired' | 'error'>('waiting')
  const [timeRemaining, setTimeRemaining] = useState(900) // 15 minutes in seconds
  const [message, setMessage] = useState('')
  const [email, setEmail] = useState('')
  const [deviceName, setDeviceName] = useState('')

  useEffect(() => {
    if (!sessionId) {
      setStatus('error')
      setMessage('Invalid session. Please try again.')
      return
    }

    // Get stored device info
    const storedEmail = localStorage.getItem('emailForSignIn')
    const storedDevice = localStorage.getItem('deviceName')
    setEmail(storedEmail || '')
    setDeviceName(storedDevice || '')
    
    console.log('[v0] Verify page loaded - sessionId:', sessionId)
    console.log('[v0] Stored email:', storedEmail)
  }, [sessionId])

  useEffect(() => {
    if (!sessionId || status !== 'waiting') return

    console.log('[v0] Starting polling for verification on original device')
    
    // Poll Supabase directly for verification status
    const pollInterval = setInterval(async () => {
      try {
        console.log('[v0] Polling verification status for session:', sessionId)
        
        // Query the login_sessions table directly
        const { data, error } = await supabase
          .from('login_sessions')
          .select('verified, expires_at, email')
          .eq('session_id', sessionId)
          .single()

        if (error) {
          console.error('[v0] Error fetching session:', error.message)
          return
        }

        if (!data) {
          console.warn('[v0] Session not found')
          return
        }

        console.log('[v0] Session data:', { verified: data.verified, email: data.email })

        // Check if session has expired
        const expiresAt = new Date(data.expires_at)
        const now = new Date()
        
        if (now > expiresAt) {
          console.log('[v0] Session has expired')
          setStatus('expired')
          setMessage('Login link has expired. Please request a new one.')
          clearInterval(pollInterval)
          return
        }

        // Check if verified
        if (data.verified === true) {
          console.log('[v0] ✅ Session verified detected on original device!')
          setStatus('verified')
          setMessage('Device verified! Logging you in...')
          clearInterval(pollInterval)
          
          // Complete the login process
          await completeLogin(data.email)
        }
      } catch (err) {
        console.error('[v0] Polling error:', err)
      }
    }, 2000) // Poll every 2 seconds

    // Cleanup interval on unmount
    return () => {
      console.log('[v0] Stopping verification polling')
      clearInterval(pollInterval)
    }
  }, [sessionId, status, supabase])

  const completeLogin = async (verifiedEmail: string) => {
    try {
      console.log('[v0] Completing login for email:', verifiedEmail)
      
      // Sign in with OTP (magic link authentication)
      // The session should already be established by the magic link
      // We just need to verify membership and redirect
      
      // Get current Supabase session
      const { data: { session }, error: sessionError } = await supabase.auth.getSession()
      
      if (sessionError) {
        console.error('[v0] Session error:', sessionError.message)
        throw sessionError
      }

      if (session?.user?.email) {
        console.log('[v0] ✅ Supabase session found for:', session.user.email)
        
        // Verify membership
        const { data: member, error: memberError } = await supabase
          .from('members')
          .select('id, name')
          .eq('email', session.user.email)
          .single()

        if (memberError || !member) {
          throw new Error('Member not found')
        }

        console.log('[v0] ✅ Member verified:', member.name)
        
        // Store member info
        sessionStorage.setItem('memberEmail', session.user.email)
        sessionStorage.setItem('memberName', member.name)
        sessionStorage.setItem('memberId', member.id)

        // Clear login session data
        localStorage.removeItem('emailForSignIn')
        localStorage.removeItem('sessionId')
        localStorage.removeItem('deviceName')

        // Redirect to dashboard
        console.log('[v0] === REDIRECTING TO DASHBOARD ===')
        setTimeout(() => {
          router.push('/dashboard')
        }, 1000)
      } else {
        console.warn('[v0] No Supabase session found yet, retrying in 1 second...')
        // Retry after a delay to allow magic link to process
        setTimeout(() => completeLogin(verifiedEmail), 1000)
      }
    } catch (err: any) {
      console.error('[v0] Error completing login:', err.message)
      setStatus('error')
      setMessage('Failed to complete login. Please try again.')
    }
  }

  // Countdown timer
  useEffect(() => {
    if (timeRemaining <= 0 && status === 'waiting') {
      setStatus('expired')
      setMessage('Login link has expired. Please request a new one.')
      return
    }

    const timer = setTimeout(() => {
      setTimeRemaining(timeRemaining - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [timeRemaining, status])

  const minutes = Math.floor(timeRemaining / 60)
  const seconds = timeRemaining % 60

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

        {status === 'waiting' && (
          <div className="flex flex-col items-center gap-4">
            <Spinner className="h-8 w-8" />
            <div className="text-center space-y-2">
              <h2 className="text-lg font-semibold">Waiting for verification...</h2>
              <p className="text-sm text-muted-foreground">
                Click the link in your email to verify this device
              </p>
            </div>

            <div className="w-full bg-muted rounded-lg p-4 space-y-3">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground font-medium">
                  <span className="font-bold">Email:</span> {email || 'Loading...'}
                </p>
                <p className="text-xs text-muted-foreground font-medium">
                  <span className="font-bold">Device:</span> {deviceName || 'Loading...'}
                </p>
              </div>
              <div className="text-center pt-2 border-t border-border">
                <p className="text-sm font-mono text-foreground font-bold">
                  {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </p>
                <p className="text-xs text-muted-foreground mt-1">Time remaining</p>
              </div>
            </div>
          </div>
        )}

        {status === 'verified' && (
          <div className="flex flex-col items-center gap-4">
            <CheckCircle2 className="h-12 w-12 text-secondary animate-pulse" />
            <div className="text-center space-y-2">
              <h2 className="text-lg font-semibold">Device Verified!</h2>
              <p className="text-sm text-muted-foreground">
                {message}
              </p>
            </div>
            <Spinner className="h-6 w-6" />
          </div>
        )}

        {status === 'expired' && (
          <div className="flex flex-col items-center gap-4">
            <AlertCircle className="h-12 w-12 text-destructive" />
            <div className="text-center space-y-2">
              <h2 className="text-lg font-semibold text-destructive">Login Expired</h2>
              <p className="text-sm text-muted-foreground">
                {message}
              </p>
            </div>
            <Button 
              onClick={() => router.push('/auth/signup')}
              className="w-full bg-primary hover:bg-primary/90"
            >
              Request New Login Link
            </Button>
          </div>
        )}

        {status === 'error' && (
          <div className="flex flex-col items-center gap-4">
            <AlertCircle className="h-12 w-12 text-destructive" />
            <div className="text-center space-y-2">
              <h2 className="text-lg font-semibold text-destructive">Error</h2>
              <p className="text-sm text-muted-foreground">
                {message}
              </p>
            </div>
            <Button 
              onClick={() => router.push('/auth/signup')}
              className="w-full bg-primary hover:bg-primary/90"
            >
              Return to Login
            </Button>
          </div>
        )}

        <div className="pt-4 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            Session ID: <span className="font-mono text-foreground font-medium">{sessionId?.slice(0, 8)}...</span>
          </p>
        </div>
      </Card>
    </div>
  )
}
