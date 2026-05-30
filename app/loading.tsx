import React from 'react'
import SkeletonCard from '@/components/dashboard/SkeletonCard'

export default function Loading() {
  return (
    <div className="w-full flex flex-col lg:flex-row min-h-screen">
      {/* Sidebar Placeholder matching responsive width */}
      <aside className="w-full lg:w-64 shrink-0 glass-panel border-b lg:border-r border-white/5 flex lg:flex-col justify-between p-4 lg:p-6 h-16 lg:h-screen sticky top-0 z-30 shimmer-effect">
        <div className="flex lg:flex-col items-center lg:items-start gap-6 lg:gap-8 w-full">
          {/* Logo / Brand placeholder */}
          <div className="h-8 w-28 rounded-lg bg-white/5" />
          
          {/* Nav Items placeholder */}
          <div className="hidden md:flex lg:flex-col items-start gap-4 w-full mt-4">
            <div className="h-10 w-full rounded-lg bg-white/5" />
            <div className="h-10 w-full rounded-lg bg-white/5" />
            <div className="h-10 w-full rounded-lg bg-white/5" />
            <div className="h-10 w-full rounded-lg bg-white/5" />
          </div>
        </div>
        
        {/* User profile / Demo mode placeholder */}
        <div className="hidden lg:flex items-center gap-3 w-full border-t border-white/5 pt-4">
          <div className="h-9 w-9 rounded-full bg-white/5" />
          <div className="flex-1">
            <div className="h-3 w-3/4 rounded bg-white/5 mb-2" />
            <div className="h-2 w-1/2 rounded bg-white/5" />
          </div>
        </div>
      </aside>

      {/* Main Content Area Placeholder */}
      <div className="flex-1 p-6 lg:p-8 space-y-6 overflow-y-auto">
        {/* Top Header Placeholder */}
        <div className="flex justify-between items-center shimmer-effect">
          <div>
            <div className="h-8 w-48 rounded bg-white/5 mb-2" />
            <div className="h-4 w-64 rounded bg-white/5" />
          </div>
          <div className="h-8 w-24 rounded bg-white/5" />
        </div>

        {/* Hero Tile Skeleton */}
        <div className="glass-card relative overflow-hidden rounded-xl p-6 lg:p-8 h-[160px] w-full flex flex-col justify-between shimmer-effect">
          <div>
            <div className="h-6 w-1/3 rounded bg-white/5 mb-3" />
            <div className="h-4 w-2/3 rounded bg-white/5" />
          </div>
          <div className="h-3 w-1/6 rounded bg-white/5" />
        </div>

        {/* Grid and Sidebar Bento Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Course Grid Placeholder */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <div className="h-5 w-32 rounded bg-white/5" />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          </div>

          {/* Activity / Sidebar Tile Placeholder */}
          <div className="space-y-6">
            <div className="h-5 w-32 rounded bg-white/5" />
            
            <div className="glass-card rounded-xl p-6 h-[400px] w-full flex flex-col justify-between shimmer-effect">
              <div className="space-y-4">
                <div className="h-4 w-1/2 rounded bg-white/5" />
                <div className="h-3 w-1/3 rounded bg-white/5" />
              </div>
              <div className="h-[220px] rounded bg-white/5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
