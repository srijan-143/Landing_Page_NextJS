'use client'

import React from 'react'
import NavItem from './NavItem'
import { GraduationCap, ShieldAlert, Sparkles } from 'lucide-react'

interface SidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  isMock?: boolean
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  isMock = false,
}: SidebarProps) {
  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', iconName: 'LayoutDashboard' },
    { id: 'courses', label: 'My Courses', iconName: 'BookOpen' },
    { id: 'activity', label: 'Activity Logs', iconName: 'Activity' },
    { id: 'settings', label: 'Settings', iconName: 'Settings' },
  ]

  return (
    <>
      {/* 
        Responsive Sidebar wrapper:
        - Mobile (< 768px): fixed glassmorphic bottom bar.
        - Tablet (768px to 1024px): icon-only side panel on the left.
        - Desktop (> 1024px): wide side panel with labels on the left.
      */}
      <aside className="
        w-full lg:w-64 shrink-0 
        glass-panel 
        border-b lg:border-r border-white/5 
        flex flex-row lg:flex-col justify-between 
        p-3 md:p-4 lg:p-6 
        h-16 md:h-20 lg:h-screen 
        fixed md:sticky bottom-0 lg:top-0 left-0 z-40 
        shadow-xl lg:shadow-none
      ">
        {/* Brand header & Navigation items container */}
        <div className="flex flex-row lg:flex-col items-center lg:items-start gap-4 md:gap-6 lg:gap-8 w-full">
          
          {/* Dashboard Brand Logo - Hidden on mobile bottom nav, displayed on sidebar */}
          <div className="hidden md:flex items-center gap-3 select-none">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-indigo to-primary-violet flex items-center justify-center text-white shadow-lg shadow-primary-indigo/35">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="hidden lg:block">
              <h1 className="font-heading font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-transparent">
                EduPulse
              </h1>
              <span className="text-[10px] text-text-secondary font-medium tracking-widest uppercase">
                Learning Hub
              </span>
            </div>
          </div>

          {/* Navigation Links Grid - Responsive alignment */}
          <nav className="flex flex-row lg:flex-col items-center gap-1 md:gap-2 w-full justify-around lg:justify-start">
            {navigationItems.map((item) => (
              <NavItem
                key={item.id}
                id={item.id}
                label={item.label}
                iconName={item.iconName}
                isActive={activeTab === item.id}
                onClick={() => setActiveTab(item.id)}
              />
            ))}
          </nav>
        </div>

        {/* Bottom Section: User profile and Database connection indicator */}
        <div className="hidden lg:flex flex-col gap-4 w-full border-t border-white/5 pt-4">
          
          {/* Database connection status pill */}
          {isMock ? (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-yellow-500/5 border border-yellow-500/10 text-yellow-400 text-[11px] font-medium animate-pulse">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Offline Demo Mode</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent-teal/5 border border-accent-teal/10 text-accent-teal text-[11px] font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Supabase Connected</span>
            </div>
          )}

          {/* User profile details */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary-violet to-primary-indigo p-[1px] shadow-md shadow-primary-violet/10">
              <div className="w-full h-full rounded-full bg-bg-dark flex items-center justify-center text-xs font-bold text-white">
                AM
              </div>
            </div>
            <div className="truncate">
              <p className="text-xs font-semibold text-white leading-tight">
                Alex Mercer
              </p>
              <p className="text-[10px] text-text-secondary leading-tight">
                Fullstack Intern
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
