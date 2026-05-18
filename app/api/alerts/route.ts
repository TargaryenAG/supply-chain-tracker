import { NextResponse } from 'next/server'
import { generateAlerts } from '@/lib/metrics'

export function GET() {
  return NextResponse.json({
    alerts: generateAlerts(),
  })
}
