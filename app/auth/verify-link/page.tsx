import { Suspense } from 'react'
import VerifyLinkContent from './verify-link-content'
import { Card } from '@/components/ui/card'
import { Spinner } from '@/components/ui/spinner'

function VerifyLinkLoading() {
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
        <div className="flex flex-col items-center gap-4">
          <Spinner className="h-8 w-8" />
          <div className="text-center space-y-2">
            <h2 className="text-lg font-semibold">Processing verification...</h2>
            <p className="text-sm text-muted-foreground">
              This may take a moment...
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default function VerifyLinkPage() {
  return (
    <Suspense fallback={<VerifyLinkLoading />}>
      <VerifyLinkContent />
    </Suspense>
  )
}
