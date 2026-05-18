'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import type { Alert } from '@/lib/metrics'

interface AlertPanelProps {
  alerts: Alert[]
}

const severityStyles: Record<Alert['severity'], string> = {
  CRITICAL: 'bg-red-500/20 text-red-400 border border-red-500/30',
  WARNING: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
  INFO: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
}

const severityDot: Record<Alert['severity'], string> = {
  CRITICAL: 'bg-red-500',
  WARNING: 'bg-amber-400',
  INFO: 'bg-blue-400',
}

function formatTimestamp(iso: string): string {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 60000)
  if (diff < 60) return `há ${diff}min`
  const h = Math.floor(diff / 60)
  return `há ${h}h`
}

export default function AlertPanel({ alerts: initialAlerts }: AlertPanelProps) {
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts)

  function dismiss(id: string) {
    setAlerts(prev => prev.filter(a => a.id !== id))
  }

  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-800/60 backdrop-blur-sm p-4 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-sm font-semibold text-slate-200">🚨 Alertas Ativos</span>
        {alerts.length > 0 && (
          <span className="ml-auto inline-flex items-center justify-center h-5 w-5 rounded-full bg-red-500 text-[10px] font-bold text-white">
            {alerts.length}
          </span>
        )}
      </div>

      {/* Alert list */}
      <div className="flex flex-col gap-2 flex-1 overflow-y-auto">
        {alerts.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <span className="text-emerald-400 text-sm font-medium">✓ Nenhum alerta ativo</span>
          </div>
        ) : (
          alerts.map(alert => (
            <div
              key={alert.id}
              className="rounded-lg border border-slate-700/40 bg-slate-900/50 p-3 animate-slide-in-up"
            >
              <div className="flex items-start gap-2">
                <div className={cn('mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full', severityDot[alert.severity])} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span
                      className={cn(
                        'inline-block rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider',
                        severityStyles[alert.severity],
                      )}
                    >
                      {alert.severity}
                    </span>
                    <span className="text-[10px] text-slate-500">{formatTimestamp(alert.timestamp)}</span>
                  </div>
                  <p className="text-xs text-slate-200 leading-snug mb-0.5">{alert.message}</p>
                  <p className="text-[10px] text-slate-500">{alert.entity}</p>
                </div>
                <button
                  onClick={() => dismiss(alert.id)}
                  className="flex-shrink-0 text-[10px] text-slate-500 hover:text-slate-300 transition-colors rounded px-1.5 py-0.5 hover:bg-slate-700/50"
                >
                  Dismiss
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
