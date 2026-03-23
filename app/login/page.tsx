'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { Card } from '@/components/ui/card'
import { EmailStep } from '@/components/auth/email-step'
import { SignupStep } from '@/components/auth/signup-step'
import { LoginStep } from '@/components/auth/login-step'
import { NotRegisteredStep } from '@/components/auth/not-registered-step'

type AuthStep = 'email' | 'signup' | 'login' | 'not-registered'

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

export default function LoginPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<AuthStep>('email')
  const [email, setEmail] = useState('')
  const [member, setMember] = useState<Member | undefined>()
  const [userType, setUserType] = useState<'not-member' | 'existing' | 'new' | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Check if user is already logged in
  useEffect(() => {
    const checkSession = async () => {
      const supabase = createClient()
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (session) {
        router.push('/dashboard')
      } else {
        setIsLoading(false)
      }
    }

    checkSession()
  }, [router])

  const handleEmailSubmit = (result: EmailCheckResult) => {
    const { found, userType: type, member: memberData, profile } = result
    
    console.log('[v0] handleEmailSubmit called with:', { found, type, memberData, profile })
    
    setEmail(result.found ? memberData?.email || '' : '')
    setMember(memberData)
    setUserType(type)

    // Route based on user type
    if (type === 'not-member') {
      setCurrentStep('not-registered')
    } else if (type === 'existing') {
      setCurrentStep('login')
    } else if (type === 'new') {
      setCurrentStep('signup')
    }
  }

  const handleBack = () => {
    setCurrentStep('email')
    setEmail('')
    setMember(undefined)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-hero flex flex-col">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-4 relative z-10">
        <div className="w-full max-w-md">
          {/* Top Branding */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-6">
              <img
                src="/images/team-dose-t-logo.png"
                alt="Team Dose-T Logo"
                className="h-12 w-auto"
              />
              <div>
                <h2 className="text-2xl font-bold text-foreground">Team Dose-T</h2>
                <p className="text-xs text-muted-foreground">Elite Training Platform</p>
              </div>
            </div>
          </div>

          {/* Card */}
          <Card className="glass-effect backdrop-blur-xl border-primary/20 shadow-lg p-8 space-y-6">
            {/* Header */}
            <div className="space-y-2 text-center">
              {currentStep === 'email' && (
                <>
                  <h1 className="text-3xl font-bold bg-gradient-accent bg-clip-text text-transparent">
                    Welcome Back
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    Enter your email to access your dashboard
                  </p>
                </>
              )}

              {currentStep === 'signup' && (
                <>
                  <h1 className="text-3xl font-bold bg-gradient-accent bg-clip-text text-transparent">
                    Create Account
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    Join Team Dose-T and start tracking your progress
                  </p>
                </>
              )}

              {currentStep === 'login' && (
                <>
                  <h1 className="text-3xl font-bold bg-gradient-accent bg-clip-text text-transparent">
                    Login
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    Enter your password to continue
                  </p>
                </>
              )}

              {currentStep === 'not-registered' && (
                <>
                  <h1 className="text-3xl font-bold text-foreground">
                    Email Not Found
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    This email is not registered with Team Dose-T
                  </p>
                </>
              )}
            </div>

            {/* Forms */}
            <div className="pt-4 space-y-4">
              {currentStep === 'email' && <EmailStep onNext={handleEmailSubmit} />}

              {currentStep === 'signup' && (
                <SignupStep email={email} onBack={handleBack} />
              )}

              {currentStep === 'login' && (
                <LoginStep email={email} onBack={handleBack} />
              )}

              {currentStep === 'not-registered' && (
                <NotRegisteredStep email={email} onBack={handleBack} />
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-border/50 pt-4 text-center text-xs text-muted-foreground">
              <p>Secure coaching platform by Team Dose-T</p>
            </div>
          </Card>

          {/* Bottom Info */}
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>
              Transform your fitness with professional coaching and community support
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
