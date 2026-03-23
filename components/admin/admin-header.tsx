'use client'

import Link from 'next/link'
import Image from 'next/image'

export function AdminHeader() {
  return (
    <div className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
      <div className="px-4 sm:px-6 py-3 flex items-center gap-3">
        {/* Logo */}
        <Image
          src="/images/team-dose-t-logo.png"
          alt="Team Dose-T"
          width={32}
          height={32}
          className="w-8 h-8 flex-shrink-0"
        />
        
        {/* Title */}
        <div>
          <h1 className="text-base font-bold text-gray-900">Admin Panel</h1>
          <p className="text-xs text-gray-500">Team Dose-T</p>
        </div>
      </div>
    </div>
  )
}
