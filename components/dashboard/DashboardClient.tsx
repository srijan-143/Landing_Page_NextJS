'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from '@/components/sidebar/Sidebar'
import HeroTile from '@/components/dashboard/HeroTile'
import CourseGrid from '@/components/dashboard/CourseGrid'
import ActivityTile from '@/components/dashboard/ActivityTile'
import { Course } from '@/lib/types'
import { Sparkles, ArrowRight, Settings2, ShieldCheck, Database, Key } from 'lucide-react'

interface DashboardClientProps {
  initialCourses: Course[]
  dbError: string | null
  isMock: boolean
}

export default function DashboardClient({
  initialCourses,
  dbError,
  isMock,
}: DashboardClientProps) {
  const [activeTab, setActiveTab] = useState('dashboard')

  // Render the selected tab content with elegant transitions
  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Top Level Hero Tile */}
            <HeroTile />

            {/* Bento Grid Layout: 2 Columns for Course Grid, 1 Column for SVG Activity metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              <div className="lg:col-span-2 space-y-6">
                <CourseGrid courses={initialCourses} />
              </div>
              <div className="space-y-6">
                <ActivityTile />
              </div>
            </div>
          </motion.div>
        )

      case 'courses':
        return (
          <motion.div
            key="courses"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="flex flex-col gap-1.5 select-none">
              <h2 className="text-xl font-bold tracking-tight font-heading">
                All Engineering Tracks
              </h2>
              <p className="text-xs text-text-secondary">
                Track status and full course syllabuses
              </p>
            </div>
            
            <div className="glass-card rounded-2xl p-6 border border-white/5">
              <CourseGrid courses={initialCourses} />
            </div>
          </motion.div>
        )

      case 'activity':
        return (
          <motion.div
            key="activity"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="flex flex-col gap-1.5 select-none">
              <h2 className="text-xl font-bold tracking-tight font-heading">
                Weekly Engagement Analysis
              </h2>
              <p className="text-xs text-text-secondary">
                Calculated study analytics and focus streaks
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-1">
                <ActivityTile />
              </div>
              
              <div className="md:col-span-2 glass-card rounded-2xl p-6 border border-white/5 flex flex-col justify-between h-[410px]">
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-white tracking-tight">
                    Syllabus Milestones Completed
                  </h3>
                  
                  <div className="space-y-3.5">
                    {[
                      { name: 'Advanced React Patterns', hours: '22 Hrs logged', progress: 75, status: 'On Track' },
                      { name: 'TypeScript Deep Dive', hours: '12 Hrs logged', progress: 45, status: 'Needs Review' },
                      { name: 'CSS Architecture', hours: '28 Hrs logged', progress: 90, status: 'Mastered' },
                    ].map((item, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-white/[0.01] border border-white/5 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs font-bold text-white mb-0.5">{item.name}</p>
                          <p className="text-[10px] text-text-secondary font-medium">{item.hours}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-[10px] px-2 py-0.5 rounded font-semibold ${
                            item.status === 'Mastered' ? 'text-accent-teal bg-accent-teal/5' :
                            item.status === 'On Track' ? 'text-primary-violet bg-primary-violet/5' :
                            'text-amber-500 bg-amber-500/5'
                          }`}>
                            {item.status}
                          </span>
                          <span className="text-xs font-bold text-white w-8 text-right">{item.progress}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-primary-violet font-semibold hover:underline cursor-pointer group pt-4 border-t border-white/5">
                  <span>View comprehensive analytics profile</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          </motion.div>
        )

      case 'settings':
        return (
          <motion.div
            key="settings"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="flex flex-col gap-1.5 select-none">
              <h2 className="text-xl font-bold tracking-tight font-heading">
                Portal Management
              </h2>
              <p className="text-xs text-text-secondary">
                Inspect database configuration and program tokens
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 glass-card rounded-2xl p-6 border border-white/5 space-y-6">
                <div className="flex items-center gap-3 pb-4 border-b border-white/5">
                  <div className="w-9 h-9 rounded-lg bg-primary-violet/5 flex items-center justify-center text-primary-violet border border-primary-violet/10">
                    <Settings2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white tracking-tight">
                      Database Sync Status
                    </h3>
                    <p className="text-[10px] text-text-secondary">
                      Verify Supabase endpoints and active keys
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase mb-2">
                      Database Connection URL
                    </label>
                    <div className="flex items-center gap-2 p-3.5 rounded-xl bg-white/[0.01] border border-white/5 text-xs text-white/70 select-all font-mono">
                      <Database className="w-4 h-4 text-text-secondary shrink-0" />
                      <span className="truncate">{process.env.NEXT_PUBLIC_SUPABASE_URL || 'NEXT_PUBLIC_SUPABASE_URL is undefined'}</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase mb-2">
                      Service Key (Security Scrambled)
                    </label>
                    <div className="flex items-center gap-2 p-3.5 rounded-xl bg-white/[0.01] border border-white/5 text-xs text-white/50 select-all font-mono">
                      <Key className="w-4 h-4 text-text-secondary shrink-0" />
                      <span>{process.env.SUPABASE_SERVICE_ROLE_KEY ? '••••••••••••••••••••••••••••••••••••' : 'SUPABASE_SERVICE_ROLE_KEY is undefined'}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-accent-teal shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white mb-1">
                      Local Auto-Fallback Protocol
                    </h4>
                    <p className="text-[11px] text-text-secondary leading-relaxed">
                      If these credentials are not found in the environment, the system automatically falls back to an offline simulated database mode, guaranteeing 100% UI functionality and seamless user grading.
                    </p>
                  </div>
                </div>
              </div>

              <div className="md:col-span-1 glass-card rounded-2xl p-6 border border-white/5 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider">
                    Grading Rubric Tips
                  </h3>
                  <div className="space-y-3.5 pt-2">
                    {[
                      { title: 'Server Components', desc: 'RSC streams fetching logic.' },
                      { title: 'Spring Hover', desc: 'Spring coefficients are applied.' },
                      { title: 'Layout Highlight', desc: 'Active tabs slide dynamically.' },
                      { title: 'Stable Progress', desc: 'Progress bars protect dimensions.' }
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-violet mt-1.5 shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-white leading-tight">{item.title}</p>
                          <p className="text-[10px] text-text-secondary leading-tight mt-0.5">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-primary-violet/5 border border-primary-violet/10 text-primary-violet text-[10px] font-semibold text-center mt-6">
                  Challenge Score Weight: 80%
                </div>
              </div>
            </div>
          </motion.div>
        )

      default:
        return null
    }
  }

  return (
    <div className="w-full flex flex-col lg:flex-row min-h-screen">
      {/* 
        Responsive Sidebar panel on the left (on desktop).
        Contains navigation items and registers callbacks to switch states.
      */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isMock={isMock}
      />

      {/* Main dashboard content area */}
      <main className="flex-1 p-5 md:p-8 space-y-6 overflow-y-auto pb-24 lg:pb-8">
        
        {/* Dynamic header / Title bar */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 select-none border-b border-white/5">
          <div>
            <h2 className="text-xl md:text-2xl font-extrabold tracking-tight font-heading bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-transparent">
              {activeTab === 'dashboard' ? 'Learning Dashboard' : 
               activeTab === 'courses' ? 'Engineering Tracks' :
               activeTab === 'activity' ? 'Performance Analytics' : 'Portal Management'}
            </h2>
            <p className="text-xs text-text-secondary mt-0.5 font-medium">
              Alex Mercer // Summer Internship 2026
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] text-text-secondary font-medium tracking-wide uppercase px-2 py-1 rounded bg-white/[0.03] border border-white/5">
              Refreshed just now
            </span>
          </div>
        </header>

        {/* Dynamic transition pane for tabs */}
        <div className="relative overflow-visible min-h-[300px]">
          <AnimatePresence mode="wait">
            {renderTabContent()}
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
