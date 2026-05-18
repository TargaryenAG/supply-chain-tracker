import { cn } from '@/lib/utils'
import type { SupplierRow } from '@/lib/metrics'

interface SupplierTableProps {
  suppliers: SupplierRow[]
}

const countryFlag: Record<string, string> = {
  BR: '🇧🇷',
  DE: '🇩🇪',
  TW: '🇹🇼',
  US: '🇺🇸',
}

const riskStyles: Record<SupplierRow['risk'], string> = {
  LOW: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
  MEDIUM: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
  HIGH: 'bg-red-500/20 text-red-400 border border-red-500/30',
}

const statusStyles: Record<SupplierRow['status'], string> = {
  ACTIVE: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
  UNDER_REVIEW: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
  BLOCKED: 'bg-red-500/20 text-red-400 border border-red-500/30',
}

const statusLabel: Record<SupplierRow['status'], string> = {
  ACTIVE: 'Ativo',
  UNDER_REVIEW: 'Em Revisão',
  BLOCKED: 'Bloqueado',
}

export default function SupplierTable({ suppliers }: SupplierTableProps) {
  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-800/60 backdrop-blur-sm p-4">
      <p className="text-sm font-semibold text-slate-200 mb-4">Scorecard de Fornecedores</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700/50">
              {['Fornecedor', 'País', 'Fill Rate', 'On-Time', 'Risco', 'Status'].map(col => (
                <th
                  key={col}
                  className="pb-2 text-left text-[10px] font-semibold uppercase tracking-wider text-slate-500 pr-4 last:pr-0"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/30">
            {suppliers.map(s => (
              <tr key={s.id} className="hover:bg-slate-700/20 transition-colors">
                <td className="py-2.5 pr-4 font-medium text-slate-200">{s.name}</td>
                <td className="py-2.5 pr-4 text-slate-400">
                  {countryFlag[s.country] ?? ''} {s.country}
                </td>
                <td className="py-2.5 pr-4">
                  <span
                    className={cn(
                      'font-semibold',
                      s.fillRate >= 97 ? 'text-emerald-400' : s.fillRate >= 93 ? 'text-amber-400' : 'text-red-400',
                    )}
                  >
                    {s.fillRate.toFixed(1)}%
                  </span>
                </td>
                <td className="py-2.5 pr-4">
                  <span
                    className={cn(
                      'font-semibold',
                      s.onTime >= 95 ? 'text-emerald-400' : s.onTime >= 88 ? 'text-amber-400' : 'text-red-400',
                    )}
                  >
                    {s.onTime.toFixed(1)}%
                  </span>
                </td>
                <td className="py-2.5 pr-4">
                  <span
                    className={cn(
                      'inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider',
                      riskStyles[s.risk],
                    )}
                  >
                    {s.risk}
                  </span>
                </td>
                <td className="py-2.5">
                  <span
                    className={cn(
                      'inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider',
                      statusStyles[s.status],
                    )}
                  >
                    {statusLabel[s.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
