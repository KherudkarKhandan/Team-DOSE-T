'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

interface LogoHeaderProps {
  sticky?: boolean
  variant?: 'light' | 'dark'
}

export function LogoHeader({ sticky = false, variant = 'light' }: LogoHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const bgClass = variant === 'dark' 
    ? 'bg-gradient-to-r from-foreground/95 to-foreground/90 text-white' 
    : 'bg-white/95 backdrop-blur-sm border-b border-border/50'

  const stickyClass = sticky ? 'sticky top-0 z-40' : ''

  return (
    <header className={`${bgClass} ${stickyClass}`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Image
            src="/images/team-dose-t-logo.png"
            alt="Team Dose-T"
            width={40}
            height={40}
            className="w-10 h-10"
          />
          <span className="font-bold text-lg hidden sm:inline">Team Dose-T</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="hover:text-primary transition-colors font-medium">
            Home
          </Link>
          <Link href="/login" className="hover:text-primary transition-colors font-medium">
            Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 hover:bg-primary/10 rounded-lg transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border/50 bg-gradient-to-b from-white/50 to-background-secondary/50 backdrop-blur-sm">
          <div className="px-4 py-4 space-y-3">
            <Link
              href="/"
              className="block px-4 py-2 hover:bg-primary/10 rounded-lg transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/login"
              className="block px-4 py-2 hover:bg-primary/10 rounded-lg transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
