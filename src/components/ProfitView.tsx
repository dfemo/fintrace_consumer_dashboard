'use client'

import { useState } from 'react'

type Channel = {
  channel: string
  grossRevenue: number
  platformFees: number
  processorFees: number
  refunds: number
  advertising: number
  netProfit: number
  margin: number
}

export function ProfitView({ channels }: { channels: Channel[] }) {
  const [view, setView] = useState<'channel' | 'product'>('channel')
  const maxRevenue = Math.max(...channels.map((c) => c.grossRevenue))

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        {(['channel', 'product'] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setView(v)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              view === v
                ? 'bg-accent-500 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            View by {v === 'channel' ? 'Channel' : 'Product'}
          </button>
        ))}
      </div>

      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        {channels.map((ch) => (
          <div key={ch.channel}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="font-medium text-brand-900">{ch.channel}</span>
              <span className={ch.netProfit < 0 ? 'font-medium text-red-600' : 'text-slate-600'}>
                Net £{ch.netProfit.toLocaleString()} ({ch.margin}%)
              </span>
            </div>
            <div className="flex h-6 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`${ch.netProfit < 0 ? 'bg-red-400' : 'bg-accent-500'}`}
                style={{ width: `${(ch.netProfit / maxRevenue) * 100}%` }}
                title={`Net profit: £${ch.netProfit}`}
              />
              <div
                className="bg-slate-300"
                style={{ width: `${((ch.grossRevenue - ch.netProfit) / maxRevenue) * 100}%` }}
                title={`Costs: £${ch.grossRevenue - ch.netProfit}`}
              />
            </div>
            <div className="mt-0.5 flex justify-between text-xs text-slate-400">
              <span>Revenue £{ch.grossRevenue.toLocaleString()}</span>
              {ch.netProfit < 0 && <span className="text-red-500">Loss-making</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3">Channel</th>
              <th className="px-4 py-3">Gross Revenue</th>
              <th className="px-4 py-3">Platform Fees</th>
              <th className="px-4 py-3">Processor Fees</th>
              <th className="px-4 py-3">Refunds</th>
              <th className="px-4 py-3">Advertising</th>
              <th className="px-4 py-3">Net Profit</th>
              <th className="px-4 py-3">Margin</th>
            </tr>
          </thead>
          <tbody>
            {channels.map((ch) => (
              <tr
                key={ch.channel}
                className={`border-t border-slate-100 ${ch.netProfit < 0 ? 'bg-red-50/50' : ''}`}
              >
                <td className="px-4 py-3 font-medium">{ch.channel}</td>
                <td className="px-4 py-3">£{ch.grossRevenue.toLocaleString()}</td>
                <td className="px-4 py-3 text-red-600">-£{ch.platformFees}</td>
                <td className="px-4 py-3 text-red-600">-£{ch.processorFees}</td>
                <td className="px-4 py-3 text-red-600">-£{ch.refunds}</td>
                <td className="px-4 py-3 text-red-600">-£{ch.advertising}</td>
                <td className={`px-4 py-3 font-semibold ${ch.netProfit < 0 ? 'text-red-600' : 'text-emerald-700'}`}>
                  £{ch.netProfit.toLocaleString()}
                </td>
                <td className={`px-4 py-3 ${ch.margin < 0 ? 'text-red-600' : ''}`}>{ch.margin}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-xl border border-accent-200 bg-accent-50 p-4 text-sm text-brand-900">
        <p>
          💡 <span className="font-medium">Insight:</span> Your Etsy channel is currently loss-making. Raising prices by
          12% or reallocating ad spend to Shopify could return it to profitability.
        </p>
      </div>
    </div>
  )
}
