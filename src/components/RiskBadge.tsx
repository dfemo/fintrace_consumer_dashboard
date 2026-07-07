const styles: Record<string, string> = {
  Low: 'bg-emerald-100 text-emerald-800',
  Medium: 'bg-amber-100 text-amber-800',
  High: 'bg-orange-100 text-orange-800',
  Critical: 'bg-red-100 text-red-800 ring-2 ring-red-400/50',
}

export function RiskBadge({ level, score }: { level: string; score?: number }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[level] ?? styles.Medium}`}>
      {level}
      {score !== undefined && <span className="opacity-70">({score})</span>}
    </span>
  )
}
