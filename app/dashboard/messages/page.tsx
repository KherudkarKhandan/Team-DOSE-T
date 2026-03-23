'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { DashboardNav } from '@/components/dashboard-nav'
import { MessageCard } from '@/components/message-card'
import { Card } from '@/components/ui/card'
import { MessageSquare } from 'lucide-react'

interface Message {
  id: string
  title: string
  content: string
  created_at: string
}

export default function MessagesPage() {
  const router = useRouter()
  const [memberName, setMemberName] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const checkMember = async () => {
      try {
        // Get user email from sessionStorage (custom auth)
        const userEmail = sessionStorage.getItem('userEmail')

        if (!userEmail) {
          console.log('[v0] No user email found, redirecting to login')
          router.push('/login')
          return
        }

        console.log('[v0] User authenticated with email:', userEmail)
        const normalizedEmail = userEmail.trim().toLowerCase()

        // Fetch user name from members table
        const { data: member } = await supabase
          .from('members')
          .select('name')
          .eq('email', normalizedEmail)
          .maybeSingle()

        if (member?.name) {
          setMemberName(member.name)
        } else {
          setMemberName(normalizedEmail.split('@')[0] || 'Athlete')
        }

        // Fetch messages
        const { data: messagesData } = await supabase
          .from('coach_messages')
          .select('*')
          .order('created_at', { ascending: false })

        if (messagesData) {
          setMessages(messagesData)
        }
      } catch (err: any) {
        console.error('[v0] Messages page error:', err)
      } finally {
        setLoading(false)
      }
    }

    checkMember()
  }, [supabase, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading messages...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav memberName={memberName} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-3 flex items-center gap-3">
            <MessageSquare className="w-10 h-10 text-primary" />
            Coach Messages
          </h1>
          <p className="text-lg text-muted-foreground">
            Stay updated with the latest coaching insights and team news
          </p>
        </div>

        {messages.length === 0 ? (
          <Card className="card-elevated p-16 text-center">
            <MessageSquare className="w-20 h-20 text-muted-foreground/15 mx-auto mb-4" />
            <p className="text-muted-foreground text-lg font-medium">No messages yet. Check back soon for coach updates!</p>
          </Card>
        ) : (
          <div className="space-y-6">
            {messages.map((msg) => (
              <div key={msg.id} className="animate-fade-in">
                <MessageCard {...msg} />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
