'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BarChart3, TrendingUp, Calendar } from 'lucide-react'

interface DataPoint {
  day: string
  hours: number
  x: number
  y: number
}

export default function ActivityTile() {
  const [hoveredPoint, setHoveredPoint] = useState<DataPoint | null>(null)

  // Chart Dimensions & Grid Configuration
  const width = 300
  const height = 180
  const padding = 25

  // Daily learning hours logs
  const activityData = [
    { day: 'Mon', hours: 4.0 },
    { day: 'Tue', hours: 6.5 },
    { day: 'Wed', hours: 8.0 },
    { day: 'Thu', hours: 3.5 },
    { day: 'Fri', hours: 5.0 },
    { day: 'Sat', hours: 2.0 },
    { day: 'Sun', hours: 3.5 },
  ]

  // Map data to SVG coordinates
  const maxHours = 10
  const points: DataPoint[] = activityData.map((d, index) => {
    const x = padding + (index * (width - padding * 2)) / (activityData.length - 1)
    const y = height - padding - (d.hours * (height - padding * 2)) / maxHours
    return { ...d, x, y }
  })

  // Create SVG path string for the line
  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ')

  // Create SVG path string for the gradient fill below the line
  const areaPath = `
    ${linePath} 
    L ${points[points.length - 1].x} ${height - padding} 
    L ${points[0].x} ${height - padding} 
    Z
  `

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
      className="glass-card rounded-2xl p-6 border border-white/5 flex flex-col justify-between h-[410px] w-full"
    >
      <div>
        {/* Header Section */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-primary-violet/10 border border-primary-violet/20 flex items-center justify-center text-primary-violet">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white tracking-tight">
                Learning Activity
              </h3>
              <p className="text-[10px] text-text-secondary">
                Weekly hours engagement
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-accent-teal text-xs font-semibold px-2 py-1 rounded bg-accent-teal/5 border border-accent-teal/10">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+14.5%</span>
          </div>
        </div>

        {/* Quick summary stats cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="p-3 rounded-xl bg-white/[0.01] border border-white/5">
            <span className="text-[10px] text-text-secondary block mb-1">
              This Week
            </span>
            <span className="text-base font-extrabold text-white">
              30.5 Hrs
            </span>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.01] border border-white/5">
            <span className="text-[10px] text-text-secondary block mb-1">
              Daily Average
            </span>
            <span className="text-base font-extrabold text-white">
              4.3 Hrs
            </span>
          </div>
        </div>
      </div>

      {/* SVG Responsive Line Chart */}
      <div className="relative flex-1 w-full bg-white/[0.01] border border-white/5 rounded-xl p-3 flex items-center justify-center overflow-visible select-none">
        <svg 
          viewBox={`0 0 ${width} ${height}`} 
          className="w-full h-full overflow-visible"
        >
          {/* Definitions for Gradients */}
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-primary-violet)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="var(--color-primary-indigo)" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--color-primary-indigo)" />
              <stop offset="100%" stopColor="var(--color-primary-violet)" />
            </linearGradient>
          </defs>

          {/* Grid Horizontal Guidelines */}
          {[0, 2.5, 5, 7.5, 10].map((hValue) => {
            const yPos = height - padding - (hValue * (height - padding * 2)) / maxHours
            return (
              <line
                key={hValue}
                x1={padding}
                y1={yPos}
                x2={width - padding}
                y2={yPos}
                stroke="rgba(255,255,255,0.03)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            )
          })}

          {/* Fill Area Chart under the line */}
          <path d={areaPath} fill="url(#chartGradient)" />

          {/* Spline Line drawing */}
          <path
            d={linePath}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Node Points on hover & normal */}
          {points.map((p, index) => (
            <g key={index}>
              {/* Pulsing glow under nodes */}
              <circle
                cx={p.x}
                cy={p.y}
                r={hoveredPoint?.day === p.day ? 7 : 0}
                fill="var(--color-primary-violet)"
                opacity="0.3"
                className="transition-all duration-200"
              />
              <circle
                cx={p.x}
                cy={p.y}
                r="4.5"
                fill="var(--color-bg-dark)"
                stroke={hoveredPoint?.day === p.day ? "var(--color-primary-violet)" : "var(--color-primary-indigo)"}
                strokeWidth="2"
                className="cursor-pointer transition-all duration-200"
                onMouseEnter={() => setHoveredPoint(p)}
                onMouseLeave={() => setHoveredPoint(null)}
              />
            </g>
          ))}

          {/* X Axis Labels */}
          {points.map((p, index) => (
            <text
              key={index}
              x={p.x}
              y={height - 8}
              fill="rgba(255,255,255,0.3)"
              fontSize="8.5"
              fontWeight="500"
              textAnchor="middle"
            >
              {p.day}
            </text>
          ))}

          {/* Y Axis short ticks */}
          {[0, 5, 10].map((tick) => {
            const yPos = height - padding - (tick * (height - padding * 2)) / maxHours
            return (
              <text
                key={tick}
                x={8}
                y={yPos + 3}
                fill="rgba(255,255,255,0.25)"
                fontSize="8"
                fontWeight="500"
              >
                {tick}h
              </text>
            )
          })}
        </svg>

        {/* Floating Tooltip Box */}
        <AnimatePresence>
          {hoveredPoint && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -5 }}
              transition={{ duration: 0.12 }}
              style={{
                position: 'absolute',
                left: `${(hoveredPoint.x / width) * 100}%`,
                top: `${(hoveredPoint.y / height) * 100 - 32}%`,
                transform: 'translateX(-50%)',
              }}
              className="px-2 py-1 bg-white/95 border border-white/20 shadow-xl rounded-lg text-bg-dark text-[10px] font-bold pointer-events-none z-30 select-none flex items-center gap-1.5"
            >
              <Calendar className="w-3 h-3 text-primary-indigo" />
              <span>{hoveredPoint.day}: {hoveredPoint.hours}h</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
