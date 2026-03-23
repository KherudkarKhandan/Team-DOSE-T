'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { X, Home, Video, Calendar, Trophy, MessageSquare, User, Settings, Dumbbell } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

interface MobileSidebarProps {
  isOpen: boolean
  onClose: () => void
  isAdmin: boolean
  checkingAdmin: boolean
}

export function MobileSidebar({ isOpen, onClose, isAdmin, checkingAdmin }: MobileSidebarProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const navItems = [
    { href: '/dashboard', label: 'Home', icon: Home },
    { href: '/dashboard/events', label: 'Events', icon: Calendar },
    { href: '/dashboard/training', label: 'Training Videos', icon: Video },
    { href: '/dashboard/leaderboard', label: 'Leaderboard', icon: Trophy },
    { href: '/dashboard/messages', label: 'Messages', icon: MessageSquare },
    { href: '/dashboard/profile', label: 'Profile', icon: User },
  ]

  return (
    <>
      {/* Backdrop Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Mobile Sidebar Drawer */}
      <div
        className={`fixed top-0 left-0 h-screen w-[85%] max-w-sm bg-gradient-to-b from-card via-card to-background border-r border-primary/20 z-50 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Close Button and Logo */}
        <div className="flex items-center justify-between p-4 border-b border-primary/20">
          <Link href="/dashboard" onClick={onClose} className="flex items-center gap-2 hover:opacity-80 transition-opacity flex-shrink-0">
            <Image
              src="/images/team-dose-t-logo.png"
              alt="Team Dose-T"
              width={32}
              height={32}
              className="w-8 h-8"
            />
            <div>
              <div className="font-bold text-sm text-foreground">Team Dose-T</div>
              <div className="text-xs text-muted-foreground">Training Hub</div>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="p-1 hover:bg-primary/10 rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1 p-3">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link key={item.href} href={item.href} onClick={onClose}>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 rounded-lg hover:bg-primary/10 text-foreground hover:text-primary transition-colors"
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="font-medium">{item.label}</span>
                </Button>
              </Link>
            )
          })}
        </nav>

        {/* Admin Button */}
        {isAdmin && !checkingAdmin && (
          <div className="p-3 border-t border-primary/20 bg-gradient-to-b from-transparent to-primary/5">
            <Link href="/admin" onClick={onClose} className="block">
              <Button className="w-full gap-2 bg-black text-white hover:bg-black/80 font-semibold rounded-lg transition-all">
                <Settings className="w-5 h-5" />
                <span>Admin Panel</span>
              </Button>
            </Link>
          </div>
        )}

        {/* Spacer */}
        <div className="flex-shrink-0 h-4" />
      </div>
    </>
  )
}
