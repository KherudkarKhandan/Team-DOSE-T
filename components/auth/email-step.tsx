'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'

interface Member {
  id: string
  email: string
  name: string
}

interface EmailCheckResult {
  found: boolean
  userType: 'not-member' | 'existing' | 'new'
  member?: Member
  profile?: any
}

export function EmailStep({
  onNext,
}: {
  onNext: (result: EmailCheckResult) => void
}) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const cleanEmail = email.trim().toLowerCase()
      console.log('[v0] INPUT EMAIL:', email)
      console.log('[v0] CLEAN EMAIL:', cleanEmail)

      const supabase = createClient()

      // STEP 1 - Fetch BOTH member and profile
      const { data: member, error: memberError } = await supabase
        .from('members')
        .select('id, email, name')
        .eq('email', cleanEmail)
        .maybeSingle()

      if (memberError) {
        console.error('[v0] Members query error:', memberError)
        setError('Failed to check email. Please try again.')
        return
      }

      console.log('[v0] MEMBER RESULT:', member)

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('email')
        .eq('email', cleanEmail)
        .maybeSingle()

      console.log('[v0] PROFILE RESULT:', profile)
      console.log('[v0] PROFILE ERROR:', profileError)

      // STEP 2 - Determine user type based on email checks
      let userType: 'not-member' | 'existing' | 'new'

      if (!member) {
        // Email NOT in members table → Not-registered
        userType = 'not-member'
      } else if (member && profile) {
        // Email in BOTH members AND profiles → Has password → Login step
        userType = 'existing'
      } else if (member && !profile) {
        // Email in members but NOT in profiles → No password yet → Signup step
        userType = 'new'
      } else {
        // Fallback
        userType = 'not-member'
      }

      console.log('[v0] FINAL USER TYPE:', userType)
      console.log('[v0] PROFILE PASSED:', profile)

      // STEP 3 - Pass complete data
      onNext({
        found: !!member,
        userType,
        member,
        profile,
      })
    } catch (err) {
      console.error('[v0] Email check error:', err)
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
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          disabled={loading}
          required
          className="w-full"
        />
      </div>

      {error && (
        <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">
          {error}
        </div>
      )}

      <Button
        type="submit"
        disabled={loading || !email}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Checking...
          </>
        ) : (
          'Continue'
        )}
      </Button>
    </form>
  )
}
