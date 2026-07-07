'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { Alert } from '@/lib/api'

const filters = ['All', 'Cash', 'Risk', 'Payouts', 'Reconciliation'] as const

export function AlertsList({ alerts: initial }: { alerts: Alert[] }) {
  const [alerts, setAlerts] = useState(initial)
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')

  const filtered = alerts.filter((a) => {
    if (filter === 'All') return true
    const map: Record<string, string> = {
      Cash: 'cash',
      Risk: 'risk',
      Payouts: 'payout',
      Reconciliation: 'reconciliation',
    }
    return a.category === map[filter]
  })

  function markAllRead() {
    setAlerts((prev) => prev.map((a) => ({ ...a, unread: false })))
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                filter === f
                  ? 'bg-accent-500 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={markAllRead}
          className="text-sm text-accent-600 hover:underline"
        >
          Mark All as Read
        </button>
      </div>

      <ul className="space-y-2">
        {filtered.map((alert) => (
          <li
            key={alert.id}
            className={`flex items-start gap-4 rounded-xl border p-4 ${
              alert.unread ? 'border-accent-200 bg-accent-50/30' : 'border-slate-200 bg-white'
            }`}
          >
            {alert.unread && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-500" />}
            {!alert.unread && <span className="mt-1.5 h-2 w-2 shrink-0" />}
            <span className="text-xl">{alert.icon}</span>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-brand-900">{alert.title}</p>
              <p className="mt-0.5 text-sm text-slate-600">{alert.description}</p>
              <p className="mt-1 text-xs text-slate-400">{alert.timestamp}</p>
            </div>
            <Link
              href={alert.link}
              className="shrink-0 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50"
            >
              View
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
