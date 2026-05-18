import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPct(v: number) {
  return `${v.toFixed(1)}%`
}

export function formatNumber(v: number) {
  return new Intl.NumberFormat('pt-BR').format(v)
}
