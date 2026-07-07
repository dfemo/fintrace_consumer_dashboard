import Link from 'next/link'
import { RiskBadge } from '@/components/RiskBadge'
import { StatCard } from '@/components/StatCard'
import { getDashboardSummary, getOrders } from '@/lib/api'

export default async function DashboardPage() {
  const [summary, orders] = await Promise.all([getDashboardSummary(), getOrders()])

  const recentOrders = orders.orders.slice(0, 8)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">Welcome back, Amara — here&apos;s your multi-channel overview</p>
        </div>
        <Link href="/onboarding" className="text-sm text-accent-600 hover:underline">
          Connect more platforms
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Revenue This Month" value={`£${summary.totalRevenueGbp.toLocaleString()}`} />
        <StatCard label="Net Profit This Month" value={`£${summary.netProfitGbp.toLocaleString()}`} />
        <StatCard label="Pending Payouts" value={`£${summary.pendingPayoutsGbp.toLocaleString()}`} />
        <StatCard label="Open Orders" value={String(summary.openOrders)} />
      </div>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="font-semibold text-brand-900">Recent orders</h2>
          <p className="text-sm text-slate-500">Across Shopify, TikTok Shop, and Etsy</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Channel</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Item</th>
                <th className="px-4 py-3">Gross Value</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Risk Score</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o) => (
                <tr key={o.id} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-mono text-xs">{o.id}</td>
                  <td className="px-4 py-3">{o.channel}</td>
                  <td className="px-4 py-3 text-slate-500">
                    {new Date(o.createdAt).toLocaleDateString('en-GB')}
                  </td>
                  <td className="px-4 py-3">{o.item ?? '—'}</td>
                  <td className="px-4 py-3">£{o.amountGbp.toFixed(2)}</td>
                  <td className="px-4 py-3 text-slate-600">{o.status ?? '—'}</td>
                  <td className="px-4 py-3">
                    <RiskBadge level={o.riskLevel} score={o.riskScore} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
