'use client'

import { Button } from '@/components/ui/button'

interface NotRegisteredStepProps {
  email: string
  onBack: () => void
}

export function NotRegisteredStep({ email, onBack }: NotRegisteredStepProps) {
  return (
    <div className="space-y-4">
      <div className="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
        <h3 className="font-semibold text-amber-900 dark:text-amber-100 mb-2">
          You are not registered in Team Dose-T
        </h3>
        <p className="text-sm text-amber-800 dark:text-amber-200">
          The email <span className="font-semibold">{email}</span> is not found in our members list.
        </p>
      </div>

      <div className="space-y-2">
        <Button
          onClick={onBack}
          variant="outline"
          className="w-full"
        >
          Try Another Email
        </Button>
        <Button
          onClick={() =>
            window.open('https://team-dose-t-website.vercel.app/auth/signup', '_blank')
          }
          className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
        >
          Join Team DOSE-T
        </Button>
      </div>
    </div>
  )
}

