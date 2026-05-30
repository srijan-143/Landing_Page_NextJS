'use client'

import React from 'react'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'

interface NavItemProps {
  id: string
  label: string
  iconName: string
  isActive: boolean
  onClick: () => void
}

export default function NavItem({
  id,
  label,
  iconName,
  isActive,
  onClick,
}: NavItemProps) {
  // Safe dynamic lucide-react icon rendering
  const LucideIcon = (Icons as any)[iconName] || Icons.HelpCircle

  return (
    <button
      onClick={onClick}
      className={`relative w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 outline-none select-none group cursor-pointer ${
        isActive 
          ? 'text-white font-semibold' 
          : 'text-text-secondary hover:text-white'
      }`}
    >
      {/* Sliding Active Pill Background */}
      {isActive && (
        <motion.div
          layoutId="nav-highlight"
          className="absolute inset-0 bg-white/[0.06] border border-white/5 rounded-xl z-0"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}

      {/* Nav Link Elements (relative layout to stand above the sliding highlight pill) */}
      <span className="relative z-10 flex items-center justify-center shrink-0">
        <LucideIcon 
          className={`w-5 h-5 transition-transform duration-300 ${
            isActive ? 'scale-105' : 'group-hover:scale-105'
          }`} 
        />
      </span>

      {/* Label (hidden on smaller screen widths, shown only on desktop sidebar) */}
      <span className="relative z-10 hidden lg:block truncate transition-opacity duration-300">
        {label}
      </span>

      {/* Tooltip for medium screens (icon-only mode) */}
      <span className="absolute left-16 px-2 py-1 rounded bg-bg-dark border border-white/10 text-white text-xs opacity-0 group-hover:opacity-100 hidden md:block lg:hidden z-50 pointer-events-none transition-opacity duration-150">
        {label}
      </span>
    </button>
  )
}
