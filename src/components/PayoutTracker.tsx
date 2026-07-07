'use client'

import { useState } from 'react'
import type { Payout } from '@/lib/api'

const statusStyles = {
  green: 'bg-emerald-100 text-emerald-800',
  amber: 'bg-amber-100 text-amber-800',
  red: 'bg-red-100 text-red-800',
}

export function PayoutTracker({ payouts }: { payouts: Payout[] }) {
  const [tooltipId, setTooltipId] = useState<number | null>(null)

  const calendarDays = Array.from({ length: 14 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() + i)
    const dayPayouts = payouts.filter((p) => p.daysUntil === i + 1 || (i === 0 && p.daysUntil <= 1))
    return { date, payouts: dayPayouts }
  })

  return (
    <div className="space-y-6">
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="mb-3 text-xs font-medium uppercase text-slate-500">Next 14 days</p>
        <div className="flex min-w-[600px] gap-1">
          {calendarDays.map((day, i) => (
            <div key={i} className="flex-1 text-center">
              <p className="text-[10px] text-slate-400">
                {day.date.toLocaleDateString('en-GB', { weekday: 'short' })}
              </p>
              <p className="text-xs font-medium text-slate-600">{day.date.getDate()}</p>
              {day.payouts.length > 0 && (
                <div className="mt-1 rounded bg-accent-500/20 px-0.5 py-0.5 text-[9px] font-medium text-accent-700">
                  £{day.payouts.reduce((s, p) => s + p.amountGbp, 0)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {payouts.map((payout, i) => (
          <div key={payout.provider} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold text-brand-900">{payout.provider}</p>
                <p className="mt-1 text-2xl font-bold text-brand-900">£{payout.amountGbp.toLocaleString()}</p>
              </div>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[payout.statusColor]}`}>
                {payout.status}
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              Expected in {payout.daysUntil} day{payout.daysUntil !== 1 ? 's' : ''}
            </p>
            <button
              type="button"
              className="mt-2 text-xs text-accent-600 hover:underline"
              onClick={() => setTooltipId(tooltipId === i ? null : i)}
            >
              Why?
            </button>
            {tooltipId === i && (
              <p className="mt-2 rounded-lg bg-slate-50 p-2 text-xs text-slate-600">{payout.reason}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
