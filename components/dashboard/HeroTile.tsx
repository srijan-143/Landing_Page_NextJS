'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Flame, Clock, Trophy } from 'lucide-react'

export default function HeroTile() {
  const stats = [
    { label: 'Weekly Streak', value: '12 Days', icon: Flame, color: 'text-orange-500 bg-orange-500/5' },
    { label: 'Learning Hours', value: '32.5 hrs', icon: Clock, color: 'text-accent-teal bg-accent-teal/5' },
    { label: 'Completed Tracks', value: '1 of 4', icon: Trophy, color: 'text-yellow-500 bg-yellow-500/5' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative w-full rounded-2xl overflow-hidden glass-panel border border-white/5 p-6 lg:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
    >
      {/* 
        The "One Visual Touch": Slow-pulsing ambient glow ring behind the hero card.
        This sits inside the card as a subtle gradient circle overlay.
      */}
      <div 
        className="absolute right-0 top-0 w-80 h-80 rounded-full bg-gradient-to-br from-primary-violet/15 to-transparent blur-3xl pointer-events-none z-0" 
        aria-hidden="true" 
      />
      <div 
        className="absolute -left-10 -bottom-10 w-64 h-64 rounded-full bg-primary-indigo/10 blur-3xl pointer-events-none z-0" 
        aria-hidden="true" 
      />

      {/* Greeting Content (Left column) */}
      <div className="relative z-10 space-y-3 max-w-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/5 text-xs text-primary-violet font-semibold">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>Summer Intern Program // Phase II</span>
        </div>
        
        <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight font-heading bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent">
          Welcome back, Alex!
        </h2>
        
        <p className="text-text-secondary text-sm lg:text-base leading-relaxed">
          You are making outstanding progress this week. Your average completion rate is <strong className="text-white font-medium">60%</strong> across your engineering tracks. Keep up the high-momentum sprint!
        </p>
      </div>

      {/* Quick Stats Grid (Right column) */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 md:flex md:flex-col lg:flex-row gap-4 shrink-0 w-full md:w-auto">
        {stats.map((stat, idx) => {
          const StatIcon = stat.icon
          return (
            <div 
              key={idx} 
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.02] border border-white/5 min-w-[150px] shadow-sm hover:border-white/10 transition-colors"
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${stat.color}`}>
                <StatIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-text-secondary font-medium tracking-wide uppercase">
                  {stat.label}
                </p>
                <p className="text-sm font-bold text-white tracking-tight">
                  {stat.value}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}
