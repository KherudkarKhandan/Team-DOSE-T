'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { requestMagicLink } from '@/app/actions/auth'

const RATE_LIMIT_KEY = 'magic_link_rate_limit'
const COOLDOWN_SECONDS = 60

export function EmailEntryForm() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [cooldownTime, setCooldownTime] = useState(0)
  const router = useRouter()

  // Check for rate limit on component mount
  useEffect(() => {
    const storedTime = sessionStorage.getItem(RATE_LIMIT_KEY)
    if (storedTime) {
      const remainingTime = COOLDOWN_SECONDS - Math.floor((Date.now() - parseInt(storedTime)) / 1000)
      if (remainingTime > 0) {
        setCooldownTime(remainingTime)
      } else {
        sessionStorage.removeItem(RATE_LIMIT_KEY)
      }
    }
  }, [])

  // Countdown timer
  useEffect(() => {
    if (cooldownTime <= 0) return

    const timer = setTimeout(() => {
      setCooldownTime(cooldownTime - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [cooldownTime])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    // Check rate limit
    if (cooldownTime > 0) {
      setError(`Please wait ${cooldownTime} seconds before requesting another link.`)
      return
    }

    setLoading(true)

    try {
      // Generate unique session ID for this device
      const sessionId = crypto.randomUUID()
      const deviceName = `${navigator.platform} - ${new Date().toLocaleDateString()}`
      const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString() // 15 minutes
      
      const result = await requestMagicLink(email, sessionId)

      if (result.success) {
        // Set rate limit
        sessionStorage.setItem(RATE_LIMIT_KEY, Date.now().toString())
        setCooldownTime(COOLDOWN_SECONDS)
        
        // Store session data for device verification
        localStorage.setItem('emailForSignIn', email.toLowerCase())
        localStorage.setItem('sessionId', sessionId)
        localStorage.setItem('deviceName', deviceName)
        
        // Create login session in database
        try {
          const response = await fetch('/api/auth/create-session', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              sessionId,
              email: email.toLowerCase(),
              deviceName,
              expiresAt,
            }),
          })

          if (!response.ok) {
            console.error('[v0] Failed to create session in database')
          }
        } catch (dbErr) {
          console.error('[v0] Error creating session:', dbErr)
        }
        
        // Show success message
        setSuccess('Check your email for the login link!')
        setEmail('')
        
        // Redirect to verify page after a brief delay
        setTimeout(() => {
          router.push(`/auth/verify?sessionId=${sessionId}`)
        }, 1500)
      } else {
        // Handle specific error cases
        if (result.error?.includes('rate limit') || result.error?.includes('too many')) {
          setError('Too many requests. Please wait a few minutes before trying again.')
          setCooldownTime(COOLDOWN_SECONDS)
          sessionStorage.setItem(RATE_LIMIT_KEY, Date.now().toString())
        } else {
          setError(result.error || 'Failed to send login link')
        }
      }
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md space-y-6">
      <div className="flex flex-col items-center gap-3">
        <img 
          src="/images/team-dose-t-logo.png" 
          alt="Team Dose-T Logo" 
          className="h-20 w-auto"
        />
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground">Team Dose-T</h2>
          <p className="text-sm text-muted-foreground">Endurance Training Platform</p>
        </div>
      </div>
      
      {/* Members Only Message */}
      <div className="bg-primary/10 border border-primary/30 rounded-lg p-3 text-center">
        <p className="text-sm text-foreground font-medium">
          Members Only • Login to access your training dashboard
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="w-full space-y-3">
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1"
            disabled={loading || cooldownTime > 0}
          />
          <Button
            type="submit"
            disabled={loading || !email || cooldownTime > 0}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {loading ? 'Sending...' : cooldownTime > 0 ? `Wait ${cooldownTime}s` : 'Continue'}
          </Button>
        </div>
        {error && <p className="text-sm text-destructive mt-2">{error}</p>}
        {success && <p className="text-sm text-green-600 mt-2">{success}</p>}
      </form>
    </div>
  )
}
