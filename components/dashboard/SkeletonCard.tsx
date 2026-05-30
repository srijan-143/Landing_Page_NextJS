import React from 'react'

export default function SkeletonCard() {
  return (
    <div className="glass-card relative overflow-hidden rounded-xl p-6 flex flex-col justify-between h-[180px] w-full shimmer-effect">
      <div>
        <div className="flex items-center justify-between mb-4">
          {/* Icon placeholder */}
          <div className="w-10 h-10 rounded-lg bg-white/5" />
          {/* Action indicator placeholder */}
          <div className="w-4 h-4 rounded-full bg-white/5" />
        </div>
        
        {/* Title placeholder */}
        <div className="h-5 w-3/4 rounded bg-white/5 mb-2" />
        {/* Meta / progress percentage text placeholder */}
        <div className="h-3 w-1/4 rounded bg-white/5" />
      </div>

      {/* Progress bar container placeholder */}
      <div className="mt-4">
        <div className="h-2 w-full rounded bg-white/5" />
      </div>
    </div>
  )
}
