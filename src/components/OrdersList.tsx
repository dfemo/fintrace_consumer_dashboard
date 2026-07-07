'use client'

import { Fragment, useState } from 'react'
import { RiskBadge } from '@/components/RiskBadge'
import type { OrderRow } from '@/lib/api'
import { ORDER_RISK_DETAILS } from '@/lib/mock-data'

export function OrdersList({ orders }: { orders: OrderRow[] }) {
  const [expanded, setExpanded] = useState<string | null>(null)
  const [showUpgrade, setShowUpgrade] = useState(false)

  const critical = orders.find((o) => o.riskLevel === 'Critical')

  function handleRowClick(id: string, level: string) {
    setExpanded(expanded === id ? null : id)
    if (level === 'High' || level === 'Critical') setShowUpgrade(true)
  }

  return (
    <div className="space-y-4">
      {critical && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <p className="font-medium text-red-900">
            🚨 Critical Risk Order — {critical.id} requires your review before shipping.
          </p>
          <p className="mt-1 text-sm text-red-700">
            Refund probability: {ORDER_RISK_DETAILS[critical.id]?.refundProbability ?? 78}%.
          </p>
          <button
            type="button"
            onClick={() => setExpanded(critical.id)}
            className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Review Order
          </button>
        </div>
      )}

      {showUpgrade && (
        <div className="rounded-xl border border-accent-200 bg-accent-50 p-4">
          <p className="text-sm text-brand-900">
            🔒 Full risk breakdown available on Premium — £12.99/month. See all risk factors, refund probability, and
            recommended action.
          </p>
          <div className="mt-3 flex gap-3">
            <button type="button" className="rounded-lg bg-accent-500 px-4 py-2 text-sm font-medium text-white">
              Upgrade Now
            </button>
            <button
              type="button"
              onClick={() => setShowUpgrade(false)}
              className="text-sm text-slate-500 hover:underline"
            >
              Maybe Later
            </button>
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Channel</th>
                <th className="px-4 py-3">Buyer</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Risk</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => {
                const details = ORDER_RISK_DETAILS[o.id]
                const isExpanded = expanded === o.id
                return (
                  <Fragment key={o.id}>
                    <tr
                      onClick={() => handleRowClick(o.id, o.riskLevel)}
                      className={`cursor-pointer border-t border-slate-100 hover:bg-slate-50 ${
                        o.riskLevel === 'Critical' ? 'bg-red-50/50' : ''
                      }`}
                    >
                      <td className="px-4 py-3 font-mono text-xs">
                        {o.riskLevel === 'Critical' && (
                          <span className="mr-1 inline-block h-2 w-2 animate-pulse rounded-full bg-red-500" />
                        )}
                        {o.id}
                      </td>
                      <td className="px-4 py-3">{o.channel}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-200 text-xs font-medium">
                          {o.buyer ?? '—'}
                        </span>
                      </td>
                      <td className="px-4 py-3">£{o.amountGbp.toFixed(2)}</td>
                      <td className="px-4 py-3 text-slate-500">{o.paymentMethod ?? '—'}</td>
                      <td className="px-4 py-3">
                        <RiskBadge level={o.riskLevel} score={o.riskScore} />
                      </td>
                      <td className="px-4 py-3 text-accent-600">{isExpanded ? 'Hide' : 'Expand'}</td>
                    </tr>
                    {isExpanded && details && (
                      <tr className="border-t border-slate-100 bg-slate-50">
                        <td colSpan={7} className="px-4 py-4">
                          <p className="text-xs font-medium uppercase text-slate-500">Top risk factors</p>
                          <ul className="mt-2 list-inside list-disc text-sm text-slate-700">
                            {details.factors.map((f) => (
                              <li key={f}>{f}</li>
                            ))}
                          </ul>
                          <p className="mt-3 text-sm">
                            <span className="font-medium text-brand-900">Recommended: </span>
                            {details.action}
                          </p>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
