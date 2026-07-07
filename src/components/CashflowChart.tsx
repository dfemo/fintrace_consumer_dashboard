'use client'

import { useState } from 'react'
import type { CashflowPoint } from '@/lib/api'

type Props = {
  points: CashflowPoint[]
  thresholdGbp: number
}

export function CashflowChart({ points, thresholdGbp }: Props) {
  const [days, setDays] = useState(30)
  const visible = points.slice(0, days + 1)

  const allValues = visible.flatMap((p) => [p.projectedBalanceGbp, p.lowerBoundGbp ?? p.projectedBalanceGbp, p.upperBoundGbp ?? p.projectedBalanceGbp])
  const minVal = Math.min(...allValues, thresholdGbp) * 0.9
  const maxVal = Math.max(...allValues) * 1.05
  const range = maxVal - minVal || 1

  const toY = (v: number) => 100 - ((v - minVal) / range) * 100
  const thresholdY = toY(thresholdGbp)

  const linePath = visible
    .map((p, i) => {
      const x = (i / (visible.length - 1 || 1)) * 100
      const y = toY(p.projectedBalanceGbp)
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
    })
    .join(' ')

  const bandPath = [
    ...visible.map((p, i) => {
      const x = (i / (visible.length - 1 || 1)) * 100
      const y = toY(p.upperBoundGbp ?? p.projectedBalanceGbp)
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
    }),
    ...visible
      .slice()
      .reverse()
      .map((p, i) => {
        const idx = visible.length - 1 - i
        const x = (idx / (visible.length - 1 || 1)) * 100
        const y = toY(p.lowerBoundGbp ?? p.projectedBalanceGbp)
        return `L ${x} ${y}`
      }),
    'Z',
  ].join(' ')

  const dipsBelow = visible.some((p) => p.projectedBalanceGbp < thresholdGbp)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {([7, 14, 30] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDays(d)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                days === d
                  ? 'bg-accent-500 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {d} days
            </button>
          ))}
        </div>
        <button
          type="button"
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50"
        >
          Set Cash Threshold
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="relative h-56 w-full">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
            <path d={bandPath} fill="rgba(20,184,166,0.15)" />
            <line
              x1="0"
              y1={thresholdY}
              x2="100"
              y2={thresholdY}
              stroke="#ef4444"
              strokeWidth="0.3"
              strokeDasharray="2 1"
              vectorEffect="non-scaling-stroke"
            />
            <path d={linePath} fill="none" stroke="#14b8a6" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
          </svg>
          <div
            className="absolute right-0 text-xs text-red-500"
            style={{ top: `${thresholdY}%`, transform: 'translateY(-50%)' }}
          >
            £{thresholdGbp} min
          </div>
        </div>
        <div className="mt-2 flex justify-between text-xs text-slate-400">
          <span>Today</span>
          <span>+{days} days</span>
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Starting £{visible[0]?.projectedBalanceGbp.toLocaleString()} → £
          {visible.at(-1)?.projectedBalanceGbp.toLocaleString()} projected
        </p>
      </div>

      {dipsBelow && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <p className="font-medium">⚠️ Cash Warning</p>
          <p className="mt-1">
            Your balance is projected to fall below £{thresholdGbp} in ~10 days. Consider delaying your restock or
            requesting early payout.
          </p>
        </div>
      )}
    </div>
  )
}
