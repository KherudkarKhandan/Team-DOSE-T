'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'

interface LoginStepProps {
  email: string
  onBack: () => void
}

export function LoginStep({ email, onBack }: LoginStepProps) {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const normalizedEmail = email.trim().toLowerCase()

      console.log('[v0] Attempting login with:', normalizedEmail)

      // Call server endpoint to verify password
      const response = await fetch('/api/auth/verify-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: normalizedEmail,
          password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        console.error('[v0] Login failed:', data.error)
        setError(data.error || 'Login failed. Please try again.')
        return
      }

      console.log('[v0] Login successful for:', normalizedEmail)
      toast.success('Logged in successfully!')
      
      // Store email in session/localStorage for dashboard
      sessionStorage.setItem('userEmail', normalizedEmail)
      
      router.push('/dashboard')
    } catch (err) {
      console.error('[v0] Login error:', err)
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Email Address
        </label>
        <Input
          type="email"
          value={email}
          disabled
          className="w-full bg-muted text-foreground"
        />
        <p className="text-xs text-muted-foreground mt-1">
          Can't change email on this screen
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Password
        </label>
        <Input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          disabled={loading}
          required
          className="w-full"
          autoFocus
        />
      </div>

      {error && (
        <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">
          {error}
        </div>
      )}

      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          disabled={loading}
          className="w-1/3"
        >
          Back
        </Button>
        <Button
          type="submit"
          disabled={loading || !password}
          className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Logging in...
            </>
          ) : (
            'Login'
          )}
        </Button>
      </div>
    </form>
  )
}
