'use client'

import { useState, useEffect } from 'react'
import { generateMetrics, generateAlerts, supplierData } from '@/lib/metrics'
import type { KPIMetric, Alert } from '@/lib/metrics'
import KPICard from '@/components/KPICard'
import AlertPanel from '@/components/AlertPanel'
import TrendChart from '@/components/TrendChart'
import SupplierTable from '@/components/SupplierTable'
import LiveIndicator from '@/components/LiveIndicator'

interface TrendPoint {
  time: string
  otif: number
  fillRate: number
  perfectOrder: number
}

function formatTime(d: Date): string {
  return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

function metricsToPoint(metrics: KPIMetric[], time: string): TrendPoint {
  const otif = metrics.find(m => m.id === 'otif')?.value ?? 0
  const fillRate = metrics.find(m => m.id === 'fill-rate')?.value ?? 0
  const perfectOrder = metrics.find(m => m.id === 'perfect-order')?.value ?? 0
  return { time, otif, fillRate, perfectOrder }
}

export default function Home() {
  const [metrics, setMetrics] = useState<KPIMetric[]>(() => generateMetrics())
  const [alerts] = useState<Alert[]>(() => generateAlerts())
  const [history, setHistory] = useState<TrendPoint[]>(() => {
    const initial = generateMetrics()
    const now = Date.now()
    return Array.from({ length: 10 }, (_, i) => {
      const d = new Date(now - (9 - i) * 3000)
      return metricsToPoint(initial, formatTime(d))
    })
  })
  const [tick, setTick] = useState(0)
  const [currentTime, setCurrentTime] = useState(() => formatTime(new Date()))

  // Live clock — every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(formatTime(new Date()))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Metrics refresh — every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      const next = generateMetrics()
      setMetrics(next)
      setHistory(prev => {
        const point = metricsToPoint(next, formatTime(new Date()))
        const updated = [...prev, point]
        return updated.length > 20 ? updated.slice(updated.length - 20) : updated
      })
      setTick(t => t + 1)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <header className="flex items-start justify-between mb-6 gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Supply Chain Command Center
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">Powered by SAP SCM</p>
        </div>
        <div className="flex flex-col items-end gap-1 flex-shrink-0">
          <LiveIndicator />
          <span className="text-xs text-slate-500 font-mono">{currentTime}</span>
        </div>
      </header>

      {/* KPI Grid */}
      <section className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        {metrics.map(metric => (
          <KPICard key={metric.id} metric={metric} />
        ))}
      </section>

      {/* Chart + Alerts */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6">
        <div className="lg:col-span-3">
          <TrendChart data={history} />
        </div>
        <div className="lg:col-span-2">
          <AlertPanel alerts={alerts} />
        </div>
      </section>

      {/* Supplier Table */}
      <section>
        <SupplierTable suppliers={supplierData} />
      </section>

      {/* Footer tick indicator (dev aid) */}
      <p className="mt-4 text-center text-[10px] text-slate-700">
        tick #{tick} — dados simulados em tempo real
      </p>
    </main>
  )
}
