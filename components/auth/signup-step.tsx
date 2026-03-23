'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'

interface SignupStepProps {
  email: string
  onBack: () => void
}

export function SignupStep({ email, onBack }: SignupStepProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    password: '',
    dob: '',
    weight: '',
    height: '',
  })
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Validate password
      if (formData.password.length < 8) {
        setError('Password must be at least 8 characters')
        setLoading(false)
        return
      }

      // Call API to create user
      const response = await fetch('/api/auth/create-user', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password: formData.password,
          dob: formData.dob,
          weight: formData.weight,
          height: formData.height,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        const errorMessage = data.error || 'Failed to create account'
        console.log('[v0] Error response:', errorMessage, 'Status:', response.status)
        
        // Check if the error is about the user already existing
        if (errorMessage.includes('already exists') || errorMessage.includes('duplicate key') || errorMessage.includes('duplicate') || response.status === 422) {
          setError('This email is already registered. Please use the login form instead.')
        } else {
          setError(errorMessage)
        }
        setLoading(false)
        return
      }

      console.log('[v0] User created successfully, response:', data)

      // Sign in user
      const supabase = createClient()
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password: formData.password,
      })

      if (signInError) {
        console.error('[v0] Sign in error:', signInError)
        setError('Account created but login failed. Please try logging in.')
        setLoading(false)
        return
      }

      console.log('[v0] User signed in successfully')
      toast.success('Account created successfully!')
      router.push('/dashboard')
    } catch (err) {
      console.error('[v0] Signup error:', err)
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Password
        </label>
        <Input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Minimum 8 characters"
          disabled={loading}
          required
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Date of Birth
        </label>
        <Input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          disabled={loading}
          required
          className="w-full"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Weight (kg)
          </label>
          <Input
            type="number"
            name="weight"
            value={formData.weight}
            onChange={handleChange}
            placeholder="70"
            step="0.1"
            disabled={loading}
            required
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Height (cm)
          </label>
          <Input
            type="number"
            name="height"
            value={formData.height}
            onChange={handleChange}
            placeholder="180"
            step="0.1"
            disabled={loading}
            required
            className="w-full"
          />
        </div>
      </div>

      {error && (
        <div className="space-y-3">
          <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">
            {error}
          </div>
          {error.includes('already exists') && (
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              className="w-full"
            >
              Go Back to Login
            </Button>
          )}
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
          disabled={loading}
          className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Creating...
            </>
          ) : (
            'Create Account'
          )}
        </Button>
      </div>
    </form>
  )
}
