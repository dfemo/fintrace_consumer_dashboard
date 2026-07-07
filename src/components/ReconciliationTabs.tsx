'use client'

import { useState } from 'react'

type Matched = {
  orderId: string
  channel: string
  orderAmount: number
  paymentReceived: number
  fees: number
  netDeposited: number
}

type Unmatched = {
  id: string
  reason: string
  amount: number
  channel: string
  date: string
}

export function ReconciliationTabs({
  matched,
  unmatched,
  summary,
}: {
  matched: Matched[]
  unmatched: Unmatched[]
  summary: { totalTransactions: number; autoMatched: number; needsReview: number }
}) {
  const [tab, setTab] = useState<'matched' | 'review'>('matched')
  const matchPct = Math.round((summary.autoMatched / summary.totalTransactions) * 100)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="grid gap-4 sm:grid-cols-3">
          <SummaryCard label="Total transactions" value={String(summary.totalTransactions)} />
          <SummaryCard label="Auto-matched" value={`${summary.autoMatched} (${matchPct}%)`} accent />
          <SummaryCard label="Needs review" value={`${summary.needsReview} (${100 - matchPct}%)`} warn />
        </div>
        <button
          type="button"
          className="hidden rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 lg:block"
        >
          Download Reconciliation Report (CSV)
        </button>
      </div>

      <div className="flex gap-2 border-b border-slate-200">
        {(['matched', 'review'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`border-b-2 px-4 py-2 text-sm font-medium transition ${
              tab === t
                ? 'border-accent-500 text-accent-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            {t === 'matched' ? 'Matched' : 'Needs Review'}
          </button>
        ))}
      </div>

      {tab === 'matched' ? (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Channel</th>
                <th className="px-4 py-3">Order Amount</th>
                <th className="px-4 py-3">Payment Received</th>
                <th className="px-4 py-3">Fees</th>
                <th className="px-4 py-3">Net Deposited</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {matched.map((row) => (
                <tr key={row.orderId} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-mono text-xs">{row.orderId}</td>
                  <td className="px-4 py-3">{row.channel}</td>
                  <td className="px-4 py-3">£{row.orderAmount.toFixed(2)}</td>
                  <td className="px-4 py-3">£{row.paymentReceived.toFixed(2)}</td>
                  <td className="px-4 py-3 text-red-600">-£{row.fees.toFixed(2)}</td>
                  <td className="px-4 py-3 font-medium">£{row.netDeposited.toFixed(2)}</td>
                  <td className="px-4 py-3 text-emerald-600">✓ Matched</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <ul className="space-y-3">
          {unmatched.map((item) => (
            <li
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/50 p-4"
            >
              <div className="flex items-start gap-3">
                <span className="text-amber-500">⚠</span>
                <div>
                  <p className="text-sm font-medium text-brand-900">{item.reason}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {item.channel} · {item.date} · £{Math.abs(item.amount).toFixed(2)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="rounded-lg bg-accent-500 px-4 py-2 text-sm font-medium text-white hover:bg-accent-400"
              >
                Resolve
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function SummaryCard({ label, value, accent, warn }: { label: string; value: string; accent?: boolean; warn?: boolean }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
      <p
        className={`mt-1 text-xl font-semibold ${
          warn ? 'text-amber-700' : accent ? 'text-emerald-700' : 'text-brand-900'
        }`}
      >
        {value}
      </p>
    </div>
  )
}
