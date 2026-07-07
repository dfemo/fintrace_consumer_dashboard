import Link from 'next/link'
import { PLATFORMS } from '@/lib/mock-data'

const connectedIds = new Set(['shopify', 'tiktok', 'etsy'])

export default function SettingsPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="font-medium text-brand-900">Connected platforms</h2>
          <Link href="/onboarding" className="text-sm text-accent-600 hover:underline">
            Manage connections
          </Link>
        </div>
        <ul className="mt-4 space-y-2">
          {PLATFORMS.map((p) => {
            const connected = connectedIds.has(p.id)
            return (
              <li key={p.id} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm">
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white"
                    style={{ backgroundColor: p.color }}
                  >
                    {p.initials}
                  </span>
                  <span>{p.name}</span>
                </div>
                <span className={connected ? 'text-emerald-600' : 'text-amber-600'}>
                  {connected ? 'Connected' : 'Not connected'}
                </span>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-medium text-brand-900">Notification preferences</h2>
        <ul className="mt-4 space-y-3 text-sm text-slate-600">
          {['Cash warnings', 'High-risk orders', 'Payout delays', 'Reconciliation updates'].map((pref) => (
            <li key={pref} className="flex items-center justify-between">
              <span>{pref}</span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-700">On</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-medium text-brand-900">Subscription</h2>
        <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3">
          <div>
            <p className="font-medium">Free Plan</p>
            <p className="text-sm text-slate-500">Basic dashboard, cashflow, and order list</p>
          </div>
          <button
            type="button"
            className="rounded-lg bg-accent-500 px-4 py-2 text-sm font-medium text-white hover:bg-accent-400"
          >
            Upgrade — £12.99/mo
          </button>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-medium text-brand-900">Account</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-slate-500">Name</dt>
            <dd>Amara Osei</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Email</dt>
            <dd>amara@example.com</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Region</dt>
            <dd>United Kingdom</dd>
          </div>
        </dl>
      </section>
    </div>
  )
}
