'use client'

import React from 'react'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { Course } from '@/lib/types'

interface CourseTileProps {
  course: Course
  index: number
}

// Stagger child entrance variants
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 260,
      damping: 24
    }
  }
}

export default function CourseTile({ course, index }: CourseTileProps) {
  const { title, progress, icon_name } = course

  // Retrieve Lucide icon dynamically with a fallback
  const LucideIcon = (Icons as any)[icon_name] || Icons.BookOpen

  // Choose border glow and icon background gradient based on progress status
  const getProgressStyles = (val: number) => {
    if (val >= 75) return {
      gradient: 'from-primary-indigo to-primary-violet',
      glow: 'shadow-primary-violet/10 group-hover:border-primary-violet/30',
      text: 'text-primary-violet bg-primary-violet/5 border-primary-violet/10'
    }
    if (val >= 45) return {
      gradient: 'from-accent-teal to-primary-indigo',
      glow: 'shadow-primary-indigo/10 group-hover:border-primary-indigo/30',
      text: 'text-primary-indigo bg-primary-indigo/5 border-primary-indigo/10'
    }
    return {
      gradient: 'from-amber-500 to-rose-500',
      glow: 'shadow-rose-500/10 group-hover:border-rose-500/30',
      text: 'text-rose-500 bg-rose-500/5 border-rose-500/10'
    }
  }

  const styles = getProgressStyles(progress)

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`glass-card group relative flex flex-col justify-between h-[180px] rounded-xl p-6 overflow-hidden select-none cursor-pointer shadow-md ${styles.glow}`}
    >
      {/* Background visual gloss highlights */}
      <div 
        className="absolute top-0 right-0 w-24 h-24 rounded-full bg-white/[0.01] group-hover:bg-white/[0.02] blur-xl transition-colors pointer-events-none z-0" 
        aria-hidden="true" 
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3.5">
          {/* Custom themed dynamic icon container */}
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center border shrink-0 transition-transform duration-300 group-hover:scale-105 ${styles.text}`}>
            <LucideIcon className="w-5 h-5" />
          </div>
          
          {/* Mini active badge */}
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-teal animate-ping" />
            <span className="text-[9px] text-text-secondary font-semibold uppercase tracking-wider">
              Active
            </span>
          </div>
        </div>

        {/* Course details */}
        <h4 className="text-[15px] font-bold text-white tracking-tight leading-snug group-hover:text-primary-violet transition-colors">
          {title}
        </h4>
      </div>

      {/* Progress tracker & animation section */}
      <div className="relative z-10 space-y-2 mt-4">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-text-secondary font-medium">Completion</span>
          <span className="text-white">{progress}%</span>
        </div>

        {/* 
          Safe progress bar container.
          Encapsulated inside a fixed-height parent with overflow: hidden.
          The width animation triggers smoothly on mount and NEVER causes layout shifts.
        */}
        <div className="w-full h-1.5 bg-white/[0.04] border border-white/5 rounded-full overflow-hidden">
          <motion.div
            className={`h-full rounded-full bg-gradient-to-r ${styles.gradient}`}
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.25 }}
          />
        </div>
      </div>
    </motion.div>
  )
}
