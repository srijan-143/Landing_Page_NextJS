'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Course } from '@/lib/types'
import CourseTile from './CourseTile'
import { BookOpen } from 'lucide-react'

interface CourseGridProps {
  courses: Course[]
}

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05
    }
  }
}

export default function CourseGrid({ courses }: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <div className="glass-card rounded-xl p-8 text-center flex flex-col items-center justify-center min-h-[220px]">
        <BookOpen className="w-10 h-10 text-text-secondary/50 mb-3 animate-pulse" />
        <h4 className="text-sm font-bold text-white mb-1">No Active Courses</h4>
        <p className="text-xs text-text-secondary max-w-xs">
          Your syllabus is currently empty. Check back later or trigger a connection retry.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Category Header */}
      <div className="flex items-center justify-between select-none">
        <h3 className="text-sm font-bold tracking-wide uppercase text-text-secondary">
          Active Modules ({courses.length})
        </h3>
        <span className="text-[10px] text-primary-violet font-semibold tracking-wider hover:underline cursor-pointer">
          View All Syllabus
        </span>
      </div>

      {/* 
        Staggered Parent Animation Context.
        GPU-composited children elements stagger animate automatically.
      */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {courses.map((course, idx) => (
          <CourseTile
            key={course.id}
            course={course}
            index={idx}
          />
        ))}
      </motion.div>
    </div>
  )
}
