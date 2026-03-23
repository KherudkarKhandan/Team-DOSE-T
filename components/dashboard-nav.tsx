'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase-client'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Menu, LogOut, User, Settings, Home, Video, Calendar, Trophy, MessageSquare, Dumbbell } from 'lucide-react'
import Image from 'next/image'
import { MobileSidebar } from '@/components/mobile-sidebar'

export function DashboardNav({ memberName }: { memberName: string }) {
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const [checkingAdmin, setCheckingAdmin] = useState(true)

  useEffect(() => {
    const checkAdminStatus = async () => {
      try {
        const supabase = createClient()

        // Get user email from sessionStorage (custom auth)
        const userEmail = sessionStorage.getItem('userEmail')

        if (!userEmail) {
          console.log('[v0] No user email in sessionStorage')
          setIsAdmin(false)
          setCheckingAdmin(false)
          return
        }

        console.log('[v0] Checking admin status for:', userEmail)
        const normalizedEmail = userEmail.trim().toLowerCase()

        // Check if email exists in admin_emails table
        const { data } = await supabase
          .from('admin_emails')
          .select('id')
          .eq('email', normalizedEmail)
          .maybeSingle()

        console.log('[v0] Admin check for', normalizedEmail, '- Is admin:', !!data)
        setIsAdmin(!!data)
      } catch (error) {
        console.log('[v0] Error checking admin status:', error)
        setIsAdmin(false)
      } finally {
        setCheckingAdmin(false)
      }
    }

    checkAdminStatus()
  }, [])

  const handleLogout = async () => {
    try {
      // Clear session storage
      sessionStorage.removeItem('userEmail')
      sessionStorage.removeItem('memberEmail')
      sessionStorage.removeItem('memberName')
      sessionStorage.removeItem('memberId')
      sessionStorage.removeItem('authEmail')
      
      // Redirect to homepage
      window.location.href = '/'
    } catch (error) {
      console.error('[v0] Logout error:', error)
      // Still redirect even if something fails
      window.location.href = '/'
    }
  }

  return (
    <>
      <header className="sticky top-0 z-20 bg-gradient-to-r from-card via-card to-card border-b border-primary/20 shadow-md shadow-foreground/5 w-full">
        <nav className="w-full px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          {/* Logo and Branding */}
          <Link href="/dashboard" className="flex items-center gap-3 hover:opacity-80 transition-opacity flex-shrink-0">
            <Image
              src="/images/team-dose-t-logo.png"
              alt="Team Dose-T"
              width={40}
              height={40}
              className="w-10 h-10"
            />
            <div className="hidden sm:block">
              <div className="font-bold text-lg text-foreground">Team Dose-T</div>
              <div className="text-xs text-muted-foreground">Training Hub</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <Link href="/dashboard">
              <Button variant="ghost" className="gap-2 hover:text-primary">
                <Home className="w-4 h-4" />
                <span>Home</span>
              </Button>
            </Link>
            <Link href="/dashboard/events">
              <Button variant="ghost" className="gap-2 hover:text-primary">
                <Calendar className="w-4 h-4" />
                <span>Events</span>
              </Button>
            </Link>
            <Link href="/dashboard/training">
              <Button variant="ghost" className="gap-2 hover:text-primary">
                <Video className="w-4 h-4" />
                <span>Training Videos</span>
              </Button>
            </Link>
            <Link href="/dashboard/leaderboard">
              <Button variant="ghost" className="gap-2 hover:text-primary">
                <Trophy className="w-4 h-4" />
                <span>Leaderboard</span>
              </Button>
            </Link>
            <Link href="/dashboard/messages">
              <Button variant="ghost" className="gap-2 hover:text-primary">
                <MessageSquare className="w-4 h-4" />
                <span>Messages</span>
              </Button>
            </Link>
            <Link href="/dashboard/profile">
              <Button variant="ghost" className="gap-2 hover:text-primary">
                <User className="w-4 h-4" />
                <span>Profile</span>
              </Button>
            </Link>
            {isAdmin && !checkingAdmin && (
              <Link href="/admin">
                <Button className="gap-2 bg-black text-white hover:bg-black/80">
                  <Settings className="w-4 h-4" />
                  <span>Admin</span>
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(true)}
              className="hover:bg-primary/10"
            >
              <Menu className="w-5 h-5" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                  <User className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem disabled>
                  <span className="text-xs text-muted-foreground font-medium">{memberName}</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive">
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Desktop User Menu */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="text-sm text-muted-foreground font-medium px-3 py-2 bg-primary/5 rounded-lg">
              {memberName}
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="gap-2 border-destructive/30 text-destructive hover:bg-destructive/5"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </Button>
          </div>
        </nav>
      </header>

      {/* Mobile Sidebar Drawer */}
      <MobileSidebar
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        isAdmin={isAdmin}
        checkingAdmin={checkingAdmin}
      />
    </>
  )
}
