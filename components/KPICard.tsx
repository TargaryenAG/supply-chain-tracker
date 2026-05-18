'use client'

import { cn } from '@/lib/utils'
import type { KPIMetric } from '@/lib/metrics'

interface KPICardProps {
  metric: KPIMetric
}

const statusDot: Record<KPIMetric['status'], string> = {
  good: 'bg-emerald-400',
  warning: 'bg-amber-400',
  critical: 'bg-red-500',
}

const statusGlow: Record<KPIMetric['status'], string> = {
  good: 'shadow-emerald-500/10',
  warning: 'shadow-amber-500/10',
  critical: 'shadow-red-500/10',
}

export default function KPICard({ metric }: KPICardProps) {
  const last5 = metric.trend.slice(-5)
  const minVal = Math.min(...last5)
  const maxVal = Math.max(...last5)
  const range = maxVal - minVal || 1

  return (
    <div
      className={cn(
        'relative rounded-xl border border-slate-700/50 bg-slate-800/60 backdrop-blur-sm p-4 card-hover',
        'shadow-lg',
        statusGlow[metric.status],
      )}
    >
      {/* Label */}
      <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-2 leading-tight">
        {metric.label}
      </p>

      {/* Value row */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-white">
            {typeof metric.value === 'number' && metric.unit !== ''
              ? metric.value.toFixed(metric.unit === 'dias' || metric.unit === 'x' ? 1 : 1)
              : metric.value}
          </span>
          {metric.unit && (
            <span className="text-sm text-slate-400">{metric.unit}</span>
          )}
        </div>
        <div
          className={cn(
            'h-2.5 w-2.5 rounded-full ring-2 ring-offset-2 ring-offset-slate-800',
            statusDot[metric.status],
            metric.status === 'critical' ? 'ring-red-500/40' : metric.status === 'warning' ? 'ring-amber-400/40' : 'ring-emerald-400/40',
          )}
        />
      </div>

      {/* Mini sparkline */}
      <div className="flex items-end gap-0.5 h-8 mb-3">
        {last5.map((val, i) => {
          const heightPct = ((val - minVal) / range) * 100
          const barHeight = Math.max(15, heightPct)
          return (
            <div
              key={i}
              className={cn(
                'flex-1 rounded-sm opacity-80',
                metric.status === 'good'
                  ? 'bg-emerald-400'
                  : metric.status === 'warning'
                  ? 'bg-amber-400'
                  : 'bg-red-500',
              )}
              style={{ height: `${barHeight}%` }}
            />
          )
        })}
      </div>

      {/* Target */}
      <p className="text-[10px] text-slate-500">
        Meta:{' '}
        <span className="text-slate-400">
          {metric.unit === '%'
            ? `${metric.target}%`
            : metric.unit === 'dias'
            ? `< ${metric.target} dias`
            : metric.unit === 'x'
            ? `> ${metric.target}x`
            : `${metric.target}`}
        </span>
      </p>
    </div>
  )
}
