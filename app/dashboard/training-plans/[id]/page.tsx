'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { TrainingTimeline, TrainingPhase } from '@/components/training-timeline'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Spinner } from '@/components/ui/spinner'
import { ArrowLeft, Calendar, Target, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function TrainingPlanDetailPage() {
  const router = useRouter()
  const params = useParams()
  const supabase = createClient()
  const planId = params.id as string

  const [plan, setPlan] = useState<any>(null)
  const [phases, setPhases] = useState<TrainingPhase[]>([])
  const [loading, setLoading] = useState(true)
  const [enrolling, setEnrolling] = useState(false)

  useEffect(() => {
    const loadPlan = async () => {
      try {
        // Get user email from sessionStorage (custom auth)
        const userEmail = sessionStorage.getItem('userEmail')

        if (!userEmail) {
          router.push('/login')
          return
        }

        // Fetch plan details
        const { data: planData, error: planError } = await supabase
          .from('training_plans')
          .select('*')
          .eq('id', planId)
          .single()

        if (planError) {
          console.error('[v0] Error fetching plan:', planError)
          router.push('/dashboard/training-plans')
          return
        }

        setPlan(planData)

        // Fetch phases
        const { data: phasesData, error: phasesError } = await supabase
          .from('training_plan_phases')
          .select('*')
          .eq('plan_id', planId)
          .order('phase_number', { ascending: true })

        if (!phasesError && phasesData) {
          setPhases(phasesData)
        }
      } catch (err: any) {
        console.error('[v0] Plan detail error:', err)
      } finally {
        setLoading(false)
      }
    }

    loadPlan()
  }, [planId, supabase, router])

  const handleEnroll = async () => {
    try {
      setEnrolling(true)
      const userEmail = sessionStorage.getItem('userEmail')

      if (!userEmail) {
        router.push('/login')
        return
      }

      const normalizedEmail = userEmail.trim().toLowerCase()

      // Check if already enrolled
      const { data: existing } = await supabase
        .from('user_plan_enrollments')
        .select('id')
        .eq('user_email', normalizedEmail)
        .eq('plan_id', planId)
        .maybeSingle()

      if (existing) {
        alert('You are already enrolled in this plan!')
        return
      }

      // Enroll user
      const { error: enrollError } = await supabase
        .from('user_plan_enrollments')
        .insert({
          user_email: normalizedEmail,
          plan_id: planId,
          progress_percentage: 0,
        })

      if (enrollError) {
        console.error('[v0] Enrollment error:', enrollError)
        alert('Failed to enroll in plan')
        return
      }

      alert('Successfully enrolled in ' + plan.name + '!')
      router.push('/dashboard/training-plans')
    } catch (err: any) {
      console.error('[v0] Enrollment error:', err)
    } finally {
      setEnrolling(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8">
          <div className="flex items-center gap-3">
            <Spinner className="h-5 w-5" />
            <p className="text-muted-foreground">Loading plan details...</p>
          </div>
        </Card>
      </div>
    )
  }

  if (!plan) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8">
            <p className="text-center text-muted-foreground">Plan not found</p>
            <div className="text-center mt-4">
              <Link href="/dashboard/training-plans">
                <Button variant="outline">Back to Plans</Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  const getDurationInMonths = Math.ceil(plan.duration_weeks / 4.33)

  return (
    <main className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back button */}
        <Link href="/dashboard/training-plans">
          <Button variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Plans
          </Button>
        </Link>

        {/* Plan header */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-3xl mb-2">{plan.name}</CardTitle>
                <Badge className="mb-4">
                  {plan.level.charAt(0).toUpperCase() + plan.level.slice(1)}
                </Badge>
              </div>
              <Button
                onClick={handleEnroll}
                disabled={enrolling}
                size="lg"
              >
                {enrolling ? (
                  <>
                    <Spinner className="w-4 h-4 mr-2" />
                    Enrolling...
                  </>
                ) : (
                  'Enroll Now'
                )}
              </Button>
            </div>
            <CardDescription className="text-base mt-4">
              {plan.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Goal</p>
                  <p className="font-semibold">{plan.goal}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="font-semibold">
                    {plan.duration_weeks} weeks ({getDurationInMonths} months)
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Phases</p>
                  <p className="font-semibold">{phases.length} training phases</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Training timeline */}
        <Card>
          <CardHeader>
            <CardTitle>Program Structure</CardTitle>
            <CardDescription>
              Follow these phases in order to complete your training program
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TrainingTimeline phases={phases} />
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
