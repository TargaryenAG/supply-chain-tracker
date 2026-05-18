export interface KPIMetric {
  id: string
  label: string
  value: number
  unit: string
  target: number
  trend: number[]
  status: 'good' | 'warning' | 'critical'
}

export interface SupplierRow {
  id: string
  name: string
  country: string
  fillRate: number
  onTime: number
  risk: 'LOW' | 'MEDIUM' | 'HIGH'
  status: 'ACTIVE' | 'UNDER_REVIEW' | 'BLOCKED'
}

export interface Alert {
  id: string
  severity: 'CRITICAL' | 'WARNING' | 'INFO'
  message: string
  entity: string
  timestamp: string
}

function computeStatus(value: number, target: number, lowerIsBetter = false): 'good' | 'warning' | 'critical' {
  const deviation = lowerIsBetter
    ? (value - target) / (target || 1)
    : (target - value) / (target || 1)

  if (deviation <= 0.05) return 'good'
  if (deviation <= 0.15) return 'warning'
  return 'critical'
}

function vary(base: number, range = 0.2): number {
  return +(base + (Math.random() * range * 2 - range)).toFixed(2)
}

function buildTrend(base: number, range = 0.2): number[] {
  return Array.from({ length: 10 }, () => vary(base, range))
}

export function generateMetrics(): KPIMetric[] {
  const otif = vary(94.7)
  const turnover = vary(8.3)
  const fillRate = vary(97.4)
  const cycleTime = vary(4.8)
  const stockOut = vary(3, 0.2)
  const perfectOrder = vary(91.2)

  return [
    {
      id: 'otif',
      label: 'OTIF — On-Time In-Full',
      value: otif,
      unit: '%',
      target: 95,
      trend: buildTrend(94.7),
      status: computeStatus(otif, 95),
    },
    {
      id: 'inventory-turnover',
      label: 'Giro de Estoque',
      value: turnover,
      unit: 'x',
      target: 8,
      trend: buildTrend(8.3),
      status: computeStatus(turnover, 8),
    },
    {
      id: 'fill-rate',
      label: 'Fill Rate Fornecedores',
      value: fillRate,
      unit: '%',
      target: 98,
      trend: buildTrend(97.4),
      status: computeStatus(fillRate, 98),
    },
    {
      id: 'cycle-time',
      label: 'Tempo de Ciclo do Pedido',
      value: cycleTime,
      unit: 'dias',
      target: 5,
      trend: buildTrend(4.8),
      status: computeStatus(cycleTime, 5, true),
    },
    {
      id: 'stock-out',
      label: 'Eventos de Ruptura',
      value: Math.max(0, Math.round(stockOut)),
      unit: '',
      target: 0,
      trend: buildTrend(3, 0.5).map(v => Math.max(0, Math.round(v))),
      status: stockOut > 5 ? 'critical' : stockOut > 0 ? 'warning' : 'good',
    },
    {
      id: 'perfect-order',
      label: 'Taxa de Pedido Perfeito',
      value: perfectOrder,
      unit: '%',
      target: 90,
      trend: buildTrend(91.2),
      status: computeStatus(perfectOrder, 90),
    },
  ]
}

export const supplierData: SupplierRow[] = [
  {
    id: 'sup-001',
    name: 'Aço Paulista Ltda',
    country: 'BR',
    fillRate: 96.8,
    onTime: 94.2,
    risk: 'LOW',
    status: 'ACTIVE',
  },
  {
    id: 'sup-002',
    name: 'Petrobras Suprimentos',
    country: 'BR',
    fillRate: 99.1,
    onTime: 98.7,
    risk: 'LOW',
    status: 'ACTIVE',
  },
  {
    id: 'sup-003',
    name: 'Embraer Componentes',
    country: 'BR',
    fillRate: 97.5,
    onTime: 96.0,
    risk: 'LOW',
    status: 'ACTIVE',
  },
  {
    id: 'sup-004',
    name: 'AutoParts GmbH',
    country: 'DE',
    fillRate: 91.2,
    onTime: 88.4,
    risk: 'HIGH',
    status: 'UNDER_REVIEW',
  },
  {
    id: 'sup-005',
    name: 'Foxconn Supply Co.',
    country: 'TW',
    fillRate: 98.3,
    onTime: 97.1,
    risk: 'MEDIUM',
    status: 'ACTIVE',
  },
  {
    id: 'sup-006',
    name: '3M Industrial',
    country: 'US',
    fillRate: 99.4,
    onTime: 99.0,
    risk: 'LOW',
    status: 'ACTIVE',
  },
  {
    id: 'sup-007',
    name: 'Graco Brasil',
    country: 'BR',
    fillRate: 93.6,
    onTime: 91.8,
    risk: 'MEDIUM',
    status: 'ACTIVE',
  },
  {
    id: 'sup-008',
    name: 'Siemens Supply Chain',
    country: 'DE',
    fillRate: 82.1,
    onTime: 79.3,
    risk: 'HIGH',
    status: 'BLOCKED',
  },
]

export function generateAlerts(): Alert[] {
  return [
    {
      id: 'alr-001',
      severity: 'CRITICAL',
      message: 'Estoque crítico: Matéria-Prima ROH-001 abaixo do ponto de reposição',
      entity: 'Planta 1001',
      timestamp: new Date(Date.now() - 1000 * 60 * 14).toISOString(),
    },
    {
      id: 'alr-002',
      severity: 'WARNING',
      message: 'Atraso na entrega: PO 4500012847 venceu há 2 dias',
      entity: 'Aço Paulista Ltda',
      timestamp: new Date(Date.now() - 1000 * 60 * 47).toISOString(),
    },
    {
      id: 'alr-003',
      severity: 'INFO',
      message: 'Novo fornecedor aprovado para categoria MRO',
      entity: 'Graco Brasil',
      timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    },
    {
      id: 'alr-004',
      severity: 'WARNING',
      message: 'Fill rate de AutoParts GmbH caiu para 91.2% (meta: 98%)',
      entity: 'AutoParts GmbH',
      timestamp: new Date(Date.now() - 1000 * 60 * 210).toISOString(),
    },
  ]
}
