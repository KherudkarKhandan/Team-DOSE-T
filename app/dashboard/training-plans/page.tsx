'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { TrainingPlanCard } from '@/components/training-plan-card'
import { Spinner } from '@/components/ui/spinner'
import { Card } from '@/components/ui/card'

export default function TrainingPlansPage() {
  const router = useRouter()
  const supabase = createClient()
  const [memberName, setMemberName] = useState('Athlete')
  const [plans, setPlans] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadPlans = async () => {
      try {
        // Get user email from sessionStorage (custom auth)
        const userEmail = sessionStorage.getItem('userEmail')

        if (!userEmail) {
          router.push('/login')
          return
        }

        const normalizedEmail = userEmail.trim().toLowerCase()

        // Fetch member name
        const { data: member } = await supabase
          .from('members')
          .select('name')
          .eq('email', normalizedEmail)
          .maybeSingle()

        if (member?.name) {
          setMemberName(member.name)
        }

        // Fetch training plans with phase count
        const { data: plansData, error: plansError } = await supabase
          .from('training_plans')
          .select('*, training_plan_phases(count)')
          .order('created_at', { ascending: true })

        if (!plansError && plansData) {
          setPlans(plansData)
        }
      } catch (err: any) {
        console.error('[v0] Training plans error:', err)
      } finally {
        setLoading(false)
      }
    }

    loadPlans()
  }, [supabase, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8">
          <div className="flex items-center gap-3">
            <Spinner className="h-5 w-5" />
            <p className="text-muted-foreground">Loading training plans...</p>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Training Plans</h1>
          <p className="text-muted-foreground">
            Choose a training plan designed to help you achieve your goals, {memberName}
          </p>
        </div>

        {/* Plans Grid */}
        {plans.length === 0 ? (
          <Card className="p-8">
            <p className="text-center text-muted-foreground">
              No training plans available yet. Check back soon!
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {plans.map((plan) => (
              <TrainingPlanCard
                key={plan.id}
                id={plan.id}
                name={plan.name}
                description={plan.description}
                level={plan.level}
                duration_weeks={plan.duration_weeks}
                goal={plan.goal}
                phase_count={plan.training_plan_phases?.[0]?.count || 0}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
