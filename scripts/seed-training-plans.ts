import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

const trainingPlans = [
  {
    name: 'Beginner Runner - 1 Year Program',
    description: 'A comprehensive 1-year training program designed for beginners starting their running journey.',
    level: 'beginner',
    duration_weeks: 52,
    goal: 'Build strong aerobic base and complete a 10K race',
    phases: [
      {
        phase_number: 1,
        name: 'Foundation Building (Weeks 1-8)',
        description: 'Establish consistency and build aerobic base with easy runs and walk/run intervals',
        focus: 'Consistency, base building',
        weekly_mileage: 15,
      },
      {
        phase_number: 2,
        name: 'Progressive Build (Weeks 9-16)',
        description: 'Gradually increase mileage while introducing tempo runs',
        focus: 'Mileage increase, tempo introduction',
        weekly_mileage: 25,
      },
      {
        phase_number: 3,
        name: 'Speed Development (Weeks 17-24)',
        description: 'Introduce interval training and hill repeats',
        focus: 'Speed work, strength building',
        weekly_mileage: 30,
      },
      {
        phase_number: 4,
        name: 'Peak Training (Weeks 25-36)',
        description: 'Long runs increase to peak mileage with sustained efforts',
        focus: 'Peak mileage, long runs',
        weekly_mileage: 35,
      },
      {
        phase_number: 5,
        name: 'Race Specific (Weeks 37-44)',
        description: 'Target pace work and race-specific training',
        focus: 'Race pace, tapering',
        weekly_mileage: 32,
      },
      {
        phase_number: 6,
        name: 'Taper (Weeks 45-52)',
        description: 'Reduce volume while maintaining intensity, prepare for race',
        focus: 'Recovery, mental prep',
        weekly_mileage: 20,
      },
    ],
  },
  {
    name: 'Athlete Elite - 6 Month Program',
    description: 'An intensive 6-month program for experienced athletes aiming for advanced performance goals.',
    level: 'advanced',
    duration_weeks: 24,
    goal: 'Prepare for half marathon with competitive time goal',
    phases: [
      {
        phase_number: 1,
        name: 'Assessment & Planning (Weeks 1-2)',
        description: 'Establish fitness baseline and set personalized goals',
        focus: 'Evaluation, planning',
        weekly_mileage: 30,
      },
      {
        phase_number: 2,
        name: 'High Intensity Build (Weeks 3-8)',
        description: 'Progressive VO2 max work and lactate threshold training',
        focus: 'Intensity, aerobic capacity',
        weekly_mileage: 40,
      },
      {
        phase_number: 3,
        name: 'Endurance Integration (Weeks 9-14)',
        description: 'Combine high intensity with longer sustained efforts',
        focus: 'Mixed modal training',
        weekly_mileage: 45,
      },
      {
        phase_number: 4,
        name: 'Peak Competition (Weeks 15-20)',
        description: 'Race-pace efforts and competition-specific training',
        focus: 'Race preparation',
        weekly_mileage: 48,
      },
      {
        phase_number: 5,
        name: 'Pre-Race Taper (Weeks 21-24)',
        description: 'Strategic reduction with maintained intensity',
        focus: 'Freshness, recovery',
        weekly_mileage: 35,
      },
    ],
  },
]

async function seedTrainingPlans() {
  try {
    if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
      console.error('[v0] Missing Supabase credentials')
      process.exit(1)
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY)

    console.log('[v0] Starting to seed training plans...')
    console.log(`[v0] Total plans to insert: ${trainingPlans.length}`)

    // Insert plans
    for (const plan of trainingPlans) {
      const { data: insertedPlan, error: planError } = await supabase
        .from('training_plans')
        .insert({
          name: plan.name,
          description: plan.description,
          level: plan.level,
          duration_weeks: plan.duration_weeks,
          goal: plan.goal,
        })
        .select()
        .single()

      if (planError) {
        console.error('[v0] Error inserting plan:', planError)
        continue
      }

      console.log(`[v0] Created plan: ${plan.name}`)

      // Insert phases for this plan
      for (const phase of plan.phases) {
        const { error: phaseError } = await supabase
          .from('training_plan_phases')
          .insert({
            plan_id: insertedPlan.id,
            phase_number: phase.phase_number,
            name: phase.name,
            description: phase.description,
            focus: phase.focus,
            weekly_mileage: phase.weekly_mileage,
          })

        if (phaseError) {
          console.error(`[v0] Error inserting phase ${phase.phase_number}:`, phaseError)
        }
      }

      console.log(`[v0] Inserted ${plan.phases.length} phases for ${plan.name}`)
    }

    console.log('[v0] Successfully seeded all training plans!')
    process.exit(0)
  } catch (err) {
    console.error('[v0] Unexpected error:', err)
    process.exit(1)
  }
}

seedTrainingPlans()
