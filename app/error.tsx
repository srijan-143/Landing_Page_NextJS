'use client'

import React, { useEffect } from 'react'
import { AlertCircle, RefreshCw, Database, Terminal } from 'lucide-react'

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an analytics service or server log in production
    console.error('Database/Root App Error caught by boundary:', error)
  }, [error])

  return (
    <div className="flex-1 min-h-screen flex items-center justify-center p-6 relative bg-bg-dark text-text-primary">
      {/* Ambient background blur */}
      <div className="absolute w-[300px] h-[300px] rounded-full bg-destructive/10 blur-[80px] pointer-events-none" />

      <div className="glass-card relative max-w-md w-full rounded-2xl p-8 border border-white/5 shadow-2xl z-10 flex flex-col items-center text-center">
        {/* Error icon circle */}
        <div className="w-16 h-16 rounded-2xl bg-destructive/10 border border-destructive/25 flex items-center justify-center mb-6 text-destructive animate-pulse">
          <AlertCircle className="w-8 h-8" />
        </div>

        {/* Header and description */}
        <h2 className="text-2xl font-bold tracking-tight mb-2 font-heading">
          Database Sync Offline
        </h2>
        <p className="text-text-secondary text-sm mb-6 leading-relaxed">
          We encountered an issue connecting to the database server. This could be due to invalid API keys, connection failures, or schema mismatch.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full mb-6">
          <button
            onClick={() => reset()}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white text-bg-dark font-medium hover:bg-white/90 active:scale-95 transition-all text-sm cursor-pointer shadow-lg"
          >
            <RefreshCw className="w-4 h-4" />
            Retry Connection
          </button>
          
          <button
            onClick={() => {
              // Force local demo mode by setting a query parameter or localStorage, then reloading
              if (typeof window !== 'undefined') {
                window.location.reload();
              }
            }}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 active:scale-95 transition-all text-sm cursor-pointer"
          >
            <Database className="w-4 h-4" />
            Run Local Demo
          </button>
        </div>

        {/* Diagnostic Collapsible */}
        <details className="w-full text-left bg-white/[0.02] border border-white/5 rounded-xl overflow-hidden transition-all duration-300">
          <summary className="flex items-center gap-2 p-3 text-xs font-semibold text-text-secondary hover:text-white cursor-pointer select-none">
            <Terminal className="w-3.5 h-3.5" />
            <span>Developer Diagnostics</span>
          </summary>
          <div className="p-4 border-t border-white/5 font-mono text-[10px] text-destructive/90 overflow-x-auto whitespace-pre-wrap max-h-40 leading-relaxed bg-black/20">
            {error.message || 'No direct message reported by runtime.'}
            {error.digest && `\nDigest ID: ${error.digest}`}
          </div>
        </details>
      </div>
    </div>
  )
}
