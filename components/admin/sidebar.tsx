'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { usePathname } from 'next/navigation'
import { BarChart3, Users, Video, Calendar, MessageSquare, Settings, LogOut, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase-client'

const adminRoutes = [
  {
    label: 'Dashboard',
    href: '/admin',
    icon: BarChart3,
  },
  {
    label: 'Members',
    href: '/admin/members',
    icon: Users,
  },
  {
    label: 'Training Videos',
    href: '/admin/training-videos',
    icon: Video,
  },
  {
    label: 'Events',
    href: '/admin/events',
    icon: Calendar,
  },
  {
    label: 'Coach Messages',
    href: '/admin/messages',
    icon: MessageSquare,
  },
  {
    label: 'Admin',
    href: '/admin/admin',
    icon: Settings,
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    try {
      const supabase = createClient()
      
      // Sign out from Supabase
      await supabase.auth.signOut()
      
      // Clear session storage
      sessionStorage.clear()
      
      // Redirect to homepage
      window.location.href = '/'
    } catch (error) {
      console.error('[v0] Logout error:', error)
      // Still redirect even if signOut fails
      window.location.href = '/'
    }
  }

  return (
    <aside className="w-full lg:w-64 border-b lg:border-b-0 lg:border-r border-gray-200 bg-white flex flex-col h-auto lg:h-screen shadow-sm lg:shadow-none">
      {/* Header with Logo */}
      <div className="p-3 lg:p-5 border-b border-gray-200 bg-gradient-to-r from-orange-50/50 to-white">
        <Link href="/admin" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
          <Image
            src="/images/team-dose-t-logo.png"
            alt="Team Dose-T"
            width={40}
            height={40}
            className="w-8 lg:w-10 h-8 lg:h-10"
          />
          <div className="hidden sm:block">
            <h1 className="font-bold text-sm lg:text-base text-gray-900">Team Dose-T</h1>
            <p className="text-xs text-gray-500 font-medium">Admin</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-0.5 p-3 lg:p-4 overflow-y-auto overflow-x-hidden lg:overflow-x-visible">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest px-3 py-2 mb-2 hidden lg:block">Navigation</p>
        <div className="flex lg:flex-col gap-1 lg:gap-0.5 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
          {adminRoutes.map((route) => {
            const Icon = route.icon
            const isActive = pathname === route.href || pathname.startsWith(route.href + '/')

            return (
              <Link key={route.href} href={route.href} className="flex-shrink-0 lg:flex-shrink">
                <Button
                  variant={isActive ? 'default' : 'ghost'}
                  className={`justify-start lg:justify-start gap-2 lg:gap-3 rounded-lg transition-all whitespace-nowrap lg:whitespace-normal px-3 lg:px-3 py-2 text-xs lg:text-sm h-9 lg:h-10 ${
                    isActive
                      ? 'bg-orange-600 text-white shadow-sm'
                      : 'hover:bg-gray-100 text-gray-700 hover:text-orange-600'
                  }`}
                  size="sm"
                >
                  <Icon className="h-4 lg:h-4 w-4 lg:w-4 flex-shrink-0" />
                  <span className="font-medium">{route.label}</span>
                </Button>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-3 lg:p-4 border-t border-gray-200 space-y-2 bg-gray-50 hidden lg:block">
        <Link href="/dashboard">
          <Button
            variant="outline"
            className="w-full justify-start gap-2 lg:gap-3 rounded-lg border-gray-300 text-gray-700 hover:bg-gray-100 font-medium transition-all text-sm h-9"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </Button>
        </Link>
        <Button
          variant="outline"
          className="w-full justify-start gap-2 lg:gap-3 rounded-lg border-red-200 text-red-600 hover:bg-red-50 font-medium transition-all text-sm h-9"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </Button>
      </div>
      {/* Mobile Footer */}
      <div className="p-3 border-t border-gray-200 bg-gray-50 lg:hidden space-y-2">
        <Link href="/dashboard" className="block">
          <Button
            variant="outline"
            className="w-full justify-center gap-2 rounded-lg border-gray-300 text-gray-700 hover:bg-gray-100 font-medium transition-all text-xs h-9"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Dashboard</span>
          </Button>
        </Link>
        <Button
          variant="outline"
          className="w-full justify-center gap-2 rounded-lg border-red-200 text-red-600 hover:bg-red-50 font-medium transition-all text-xs h-9"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </Button>
      </div>
    </aside>
  )
}
