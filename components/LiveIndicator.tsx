export default function LiveIndicator() {
  return (
    <div className="flex items-center gap-2">
      <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot" />
      <span className="text-xs text-emerald-400 font-medium">AO VIVO</span>
    </div>
  )
}
