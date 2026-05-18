import { NextResponse } from 'next/server'
import { generateMetrics } from '@/lib/metrics'

export function GET() {
  return NextResponse.json({
    metrics: generateMetrics(),
    timestamp: new Date().toISOString(),
  })
}
