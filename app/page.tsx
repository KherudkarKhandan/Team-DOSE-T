'use client'

// Force rebuild
import { useSearchParams } from 'next/navigation'
import { Suspense, useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { WallOfGlory } from '@/components/wall-of-glory'
import { Users, Video, Zap, Trophy, Heart, Play } from 'lucide-react'
import { createClient } from '@/lib/supabase-client'
import { VideoModal } from '@/components/video-modal'

interface TrainingVideo {
  id: string
  title: string
  description: string
  category: string
  youtube_url: string
}

function HomeContent() {
  const searchParams = useSearchParams()
  const email = searchParams.get('email')
  const verified = searchParams.get('verified')
  const [videos, setVideos] = useState<TrainingVideo[]>([])
  const [loadingVideos, setLoadingVideos] = useState(true)
  const [selectedVideo, setSelectedVideo] = useState<TrainingVideo | null>(null)

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase
          .from('training_videos')
          .select('*')

        if (error) {
          console.error('[v0] Error fetching videos:', error)
          setVideos([])
        } else {
          setVideos(data || [])
        }
      } catch (error) {
        console.error('[v0] Error:', error)
        setVideos([])
      } finally {
        setLoadingVideos(false)
      }
    }

    fetchVideos()
  }, [])

  // Show non-member welcome after OTP verification
  if (verified === 'true' && email) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-center mb-2">Welcome!</h1>
            <p className="text-center text-muted-foreground">
              Email verified: <span className="font-semibold text-foreground">{email}</span>
            </p>
          </div>

          {/* Non-Member Message */}
          <div className="bg-secondary/10 p-4 rounded-lg space-y-3 border border-secondary/30">
            <p className="text-sm font-semibold text-foreground">Next Steps:</p>
            <p className="text-sm text-muted-foreground">
              Your email has been verified! To get started, please contact Team Dose-T to become a member and get access to:
            </p>
            <ul className="text-sm text-muted-foreground space-y-1 ml-4">
              <li>✓ 50+ Training Videos</li>
              <li>✓ Coach Messages & Updates</li>
              <li>✓ Monthly Events</li>
              <li>✓ Community Leaderboard</li>
            </ul>
          </div>

          <div className="space-y-3">
            <Button
              onClick={() => window.location.href = '/'}
              variant="outline"
              className="w-full"
            >
              Back to Home
            </Button>
            <Button
              onClick={() => window.open('https://teamdose-t.com/contact', '_blank')}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Contact Team Dose-T
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  // Show error for unverified non-member
  if (email && !verified) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-center mb-2">Email Not Found</h1>
            <p className="text-center text-muted-foreground">
              {email} is not yet registered as a Team Dose-T member.
            </p>
          </div>

          {/* Workflow Steps */}
          <div className="bg-muted p-4 rounded-lg space-y-3">
            <p className="text-sm font-semibold text-foreground">What you can do:</p>
            <ol className="text-sm text-muted-foreground space-y-2">
              <li className="flex gap-2">
                <span className="font-bold text-primary">1.</span>
                <span>Contact Team Dose-T to register</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-primary">2.</span>
                <span>Get added as a member</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-primary">3.</span>
                <span>Return here and log in again</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-primary">4.</span>
                <span>Access your dashboard</span>
              </li>
            </ol>
          </div>

          <div className="space-y-3">
            <Button
              onClick={() => window.location.href = '/'}
              variant="outline"
              className="w-full"
            >
              Back to Home
            </Button>
            <Button
              onClick={() => window.open('https://teamdose-t.com/contact', '_blank')}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Contact Team Dose-T
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 z-10 bg-card shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/images/team-dose-t-logo.png"
              alt="Team Dose-T Logo"
              className="h-10 w-auto"
            />
            <div className="hidden sm:block">
              <div className="text-lg font-bold text-primary">Team Dose-T</div>
              <p className="text-xs text-muted-foreground">Elite Endurance Coaching</p>
            </div>
          </div>
          <Button
            onClick={() => window.location.href = 'https://team-dose-t-website.vercel.app/auth/signup'}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Join Team Dose-T
          </Button>
        </nav>
      </header>

      <main className="w-full">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-background via-background to-background overflow-hidden pt-20 pb-16 px-4">
          {/* Background elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

          <div className="relative max-w-6xl mx-auto space-y-8 text-center">
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-foreground text-balance leading-tight">
              Train Smarter<br />Perform Stronger
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance font-light">
              Join Ironman Prashant Raut's elite coaching community. Professional training plans, proven methods, and endurance athletes achieving their goals.
            </p>
            <div className="flex justify-center">
              <Button
                onClick={() => window.location.href = '/login'}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-3 text-lg"
              >
                Login to Dashboard
              </Button>
            </div>

            {/* Stats */}
            <div className="grid sm:grid-cols-3 gap-6 pt-12">
              <div className="space-y-2">
                <div className="text-5xl font-bold text-primary">50+</div>
                <p className="text-muted-foreground font-medium">Training Videos</p>
              </div>
              <div className="space-y-2">
                <div className="text-5xl font-bold text-secondary">200+</div>
                <p className="text-muted-foreground font-medium">Active Athletes</p>
              </div>
              <div className="space-y-2">
                <div className="text-5xl font-bold text-primary">12+</div>
                <p className="text-muted-foreground font-medium">Events per Year</p>
              </div>
            </div>
          </div>
        </section>

        {/* About Team Dose-T */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">

            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
                Why Team Dose-T
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A complete endurance training ecosystem with elite coaching, structured programs, and a supportive community
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">

              <Card className="p-8 hover:shadow-lg transition-all duration-300 ease-in-out">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Trophy className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Expert Coaching</h3>
                <p className="text-muted-foreground">
                  Learn from Ironman Prashant Raut with 10+ years of coaching experience and proven results.
                </p>
              </Card>

              <Card className="p-8 hover:shadow-lg transition-all duration-300 ease-in-out">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-6">
                  <Users className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Thriving Community</h3>
                <p className="text-muted-foreground">
                  Connect with 200+ endurance athletes, share experiences, and achieve goals together.
                </p>
              </Card>

              <Card className="p-8 hover:shadow-lg transition-all duration-300 ease-in-out">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Structured Programs</h3>
                <p className="text-muted-foreground">
                  Marathon, triathlon, and strength training programs designed for results and longevity.
                </p>
              </Card>

            </div>

          </div> {/* ✅ THIS WAS MISSING */}

        </section>

        {/* Coach Highlight */}
        <section className="py-20 px-4 bg-gradient-to-r from-primary/5 via-background to-secondary/5">
          <div className="max-w-6xl mx-auto">

            <div className="grid lg:grid-cols-2 gap-12 items-center">

              {/* LEFT CONTENT */}
              <div className="space-y-6">
                <div>
                  <div className="inline-block bg-primary/10 px-4 py-2 rounded-full mb-4">
                    <span className="text-sm font-bold text-primary">Meet Your Coach</span>
                  </div>
                  <h2 className="text-4xl font-bold text-foreground">
                    Ironman Prashant Raut
                  </h2>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed">
                  With over a decade of coaching experience and a personal Ironman finish, Prashant brings both expertise and credibility to every training session. His science-backed approach, combined with personalized mentorship, has helped hundreds of athletes achieve their endurance goals.
                </p>

                <div className="space-y-3 bg-white dark:bg-slate-900 rounded-lg p-6 border border-border">
                  {[
                    "Certified Running & Triathlon Coach",
                    "Ironman Triathlon Finisher",
                    "Comrades Marathon Finisher",
                    "Certified Injury Prevention Specialist",
                    "Endurance Sports Nutrition Specialist",
                    "Multiple Marathon Runner",
                    "Sports Science Certified",
                    "100+ Athletes Coached"
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Heart className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT SIDE */}
              <div className="space-y-6">
                <blockquote className="border-l-4 border-primary pl-6 py-2 italic text-foreground">
                  "Every athlete has untapped potential. With the right coaching, community, and structure, that potential becomes reality. That's Team Dose-T."
                </blockquote>

                <Card className="overflow-hidden rounded-2xl shadow-lg">
                  <img
                    src="/images/prashant-running.jpg"
                    alt="Ironman Prashant Raut running in Team Dose-T gear"
                    className="w-full h-auto"
                  />
                </Card>
              </div>

            </div>

          </div>
        </section>

        {/* Periodization Training Roadmap */}
        <section className="py-20 px-4 bg-gradient-to-b from-background via-primary/5 to-background">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Your Training Roadmap</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Progressive periodization structure taking you from foundation to peak performance
              </p>
            </div>

            {/* 7-Step Timeline */}
            <div className="space-y-6 mb-12">
              {/* Step 1 */}
              <div className="flex gap-6 items-start group hover:bg-white/40 dark:hover:bg-slate-800/40 p-4 rounded-lg transition-all">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-3xl font-bold text-white shadow-lg">
                  1
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-xl font-bold text-foreground mb-2">General Conditioning</h3>
                  <p className="text-muted-foreground">Build aerobic base and establish movement fundamentals. Focus on consistency and injury prevention through varied training stimuli.</p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-6 items-start group hover:bg-white/40 dark:hover:bg-slate-800/40 p-4 rounded-lg transition-all">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center text-3xl font-bold text-white shadow-lg">
                  2
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-xl font-bold text-foreground mb-2">Base Building</h3>
                  <p className="text-muted-foreground">Develop aerobic capacity and training consistency. Increase weekly volume while maintaining a sustainable training load and proper recovery.</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-6 items-start group hover:bg-white/40 dark:hover:bg-slate-800/40 p-4 rounded-lg transition-all">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center text-3xl font-bold text-white shadow-lg">
                  3
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-xl font-bold text-foreground mb-2">Building Fitness</h3>
                  <p className="text-muted-foreground">Increase training intensity and introduce race-specific workouts. Develop lactate threshold, VO2 max, and sport-specific endurance.</p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex gap-6 items-start group hover:bg-white/40 dark:hover:bg-slate-800/40 p-4 rounded-lg transition-all">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center text-3xl font-bold text-white shadow-lg">
                  4
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-xl font-bold text-foreground mb-2">Peaking Fitness</h3>
                  <p className="text-muted-foreground">Reach your peak performance and competitive readiness. Fine-tune pacing strategies and build mental confidence for race day.</p>
                </div>
              </div>

              {/* Step 5 */}
              <div className="flex gap-6 items-start group hover:bg-white/40 dark:hover:bg-slate-800/40 p-4 rounded-lg transition-all">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-red-400 to-red-600 rounded-lg flex items-center justify-center text-3xl font-bold text-white shadow-lg">
                  5
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-xl font-bold text-foreground mb-2">Taper</h3>
                  <p className="text-muted-foreground">Reduce training volume while maintaining intensity. Allow your body to fully recover and store energy for optimal race day performance.</p>
                </div>
              </div>

              {/* Step 6 */}
              <div className="flex gap-6 items-start group hover:bg-white/40 dark:hover:bg-slate-800/40 p-4 rounded-lg transition-all">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center text-3xl font-bold text-white shadow-lg">
                  6
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-xl font-bold text-foreground mb-2">Event</h3>
                  <p className="text-muted-foreground">Execute your race with the training, strategy, and confidence you've built. Trust your preparation and compete at your highest level.</p>
                </div>
              </div>

              {/* Step 7 */}
              <div className="flex gap-6 items-start group hover:bg-white/40 dark:hover:bg-slate-800/40 p-4 rounded-lg transition-all">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-pink-400 to-pink-600 rounded-lg flex items-center justify-center text-3xl font-bold text-white shadow-lg">
                  7
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-xl font-bold text-foreground mb-2">Recovery</h3>
                  <p className="text-muted-foreground">Rest and recover from your event. Rebuild and prepare for the next training cycle with renewed energy and motivation.</p>
                </div>
              </div>
            </div>

            {/* Timeline Info Cards */}
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-8 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/30">
                <div className="flex items-start gap-4">
                  <div className="text-4xl font-bold text-primary">1 YR</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">Complete Training Cycle (For Beginners)</h3>
                    <p className="text-muted-foreground">The full 12-month periodization program covering all 7 steps. Ideal for beginners and those seeking comprehensive training structure with maximum results.</p>
                  </div>
                </div>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-secondary/10 via-secondary/5 to-transparent border border-secondary/30">
                <div className="flex items-start gap-4">
                  <div className="text-4xl font-bold text-secondary">6 MO</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">Athlete Accelerated Path (For Athletes)</h3>
                    <p className="text-muted-foreground">Experienced athletes can follow a 6-month program focusing on steps 3-7. Perfect for those with established base fitness seeking competition-focused training.</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>



        {/* Wall of Glory */}
        <WallOfGlory />

        {/* How It Works */}
        <section className="py-20 px-4 bg-muted">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">How It Works</h2>
              <p className="text-lg text-muted-foreground">Simple, secure, and fast access to your training platform</p>
            </div>
            <div className="grid sm:grid-cols-4 gap-4">
              {[
                { step: 1, title: 'Enter Email', icon: '✉' },
                { step: 2, title: 'Enter Password', icon: '🔐' },
                { step: 3, title: 'Login', icon: '✓' },
                { step: 4, title: 'Train', icon: '🏋' },
              ].map((item, idx) => (
                <div key={idx} className="relative">
                  <Card className="p-6 text-center h-full flex flex-col items-center justify-center hover:shadow-md transition-all duration-300 ease-in-out">
                    <div className="text-4xl mb-3">{item.icon}</div>
                    <div className="text-2xl font-bold text-primary mb-2">{item.step}</div>
                    <h3 className="font-bold text-foreground text-sm">{item.title}</h3>
                  </Card>
                  {idx < 3 && (
                    <div className="hidden sm:flex absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                      <div className="text-primary text-2xl font-bold">→</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 px-4 bg-gradient-to-r from-primary/10 via-background to-secondary/10">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground">Ready to Join Team Dose-T?</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Start your endurance transformation today with elite coaching, structured programs, and a supportive community.
              </p>
            </div>
            <div className="flex flex-col items-center gap-4 pt-4">
              <Button
                onClick={() => window.location.href = '/login'}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg w-full sm:w-auto"
              >
                Login to Your Account
              </Button>
              <p className="text-sm text-muted-foreground">
                Already a member? Log in to access your training dashboard
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border bg-card py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-3">
                <img
                  src="/images/team-dose-t-logo.png"
                  alt="Team Dose-T Logo"
                  className="h-10 w-auto"
                />
                <div>
                  <h4 className="font-bold text-foreground">Team Dose-T</h4>
                  <p className="text-xs text-muted-foreground">Elite Endurance Coaching</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground text-center md:text-right">
                © 2026 Team Dose-T. All rights reserved. | Coached by Ironman Prashant Raut
              </p>
            </div>
          </div>
        </footer>
      </main>

      {/* Video Modal */}
      <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
    </div >
  )
}

export default function Home() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomeContent />
    </Suspense>
  )
}
