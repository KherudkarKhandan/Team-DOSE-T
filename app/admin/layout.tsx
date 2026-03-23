'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { Sidebar } from '@/components/admin/sidebar'
import { Card } from '@/components/ui/card'
import { Spinner } from '@/components/ui/spinner'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAdminAccess = async () => {
      try {
        const supabase = createClient()

        // Get user email from sessionStorage (custom auth)
        const userEmail = sessionStorage.getItem('userEmail')

        if (!userEmail) {
          console.log('[v0] No user email found, redirecting to login')
          router.push('/login')
          setIsAuthorized(false)
          setLoading(false)
          return
        }

        console.log('[v0] Checking admin access for:', userEmail)
        const normalizedEmail = userEmail.trim().toLowerCase()

        // Check if email exists in admin_emails table
        const { data, error } = await supabase
          .from('admin_emails')
          .select('id')
          .eq('email', normalizedEmail)
          .maybeSingle()

        if (error) {
          console.error('[v0] Error checking admin emails:', error)
          router.push('/dashboard')
          setIsAuthorized(false)
          setLoading(false)
          return
        }

        if (!data) {
          console.log('[v0] User not authorized for admin access:', normalizedEmail)
          router.push('/dashboard')
          setIsAuthorized(false)
        } else {
          console.log('[v0] Admin access granted for:', normalizedEmail)
          setIsAuthorized(true)
        }
      } catch (error) {
        console.error('[v0] Error checking admin access:', error)
        router.push('/dashboard')
        setIsAuthorized(false)
      } finally {
        setLoading(false)
      }
    }

    checkAdminAccess()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8">
          <div className="flex items-center gap-3">
            <Spinner className="h-5 w-5" />
            <p className="text-muted-foreground">Verifying access...</p>
          </div>
        </Card>
      </div>
    )
  }

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="p-8 max-w-md">
          <h2 className="text-2xl font-bold text-foreground mb-2">Access Denied</h2>
          <p className="text-muted-foreground mb-6">You don't have permission to access the admin panel. Please contact an administrator if you believe this is an error.</p>
          <a href="/dashboard" className="inline-block px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
            Return to Dashboard
          </a>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
