'use client'

import Link from 'next/link'
import { useState } from 'react'
import { PLATFORMS } from '@/lib/mock-data'

export function OnboardingPlatforms() {
  const [connected, setConnected] = useState<Set<string>>(new Set())

  function toggleConnect(id: string) {
    setConnected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const count = connected.size
  const progress = (count / PLATFORMS.length) * 100

  return (
    <div className="min-h-screen bg-brand-950 text-white">
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="mb-2 text-center">
          <p className="text-lg font-semibold">
            FinTrace <span className="text-accent-400">SME</span>
          </p>
        </div>

        <h1 className="mt-8 text-center text-2xl font-semibold">
          Connect your selling platforms — takes under 60 seconds
        </h1>
        <p className="mt-2 text-center text-sm text-slate-400">
          Link Shopify, TikTok Shop, PayPal, Stripe, and Etsy to see your unified financial picture.
        </p>

        <div className="mt-8">
          <div className="mb-2 flex justify-between text-sm text-slate-400">
            <span>{count} of {PLATFORMS.length} connected</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-accent-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {PLATFORMS.map((platform) => {
            const isConnected = connected.has(platform.id)
            return (
              <div
                key={platform.id}
                className={`rounded-xl border p-5 transition ${
                  isConnected ? 'border-accent-500/50 bg-accent-500/10' : 'border-white/10 bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: platform.color }}
                  >
                    {platform.initials}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{platform.name}</p>
                    {isConnected ? (
                      <p className="text-sm text-accent-400">✓ Connected</p>
                    ) : (
                      <p className="text-sm text-slate-400">Not connected</p>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleConnect(platform.id)}
                  className={`mt-4 w-full rounded-lg px-4 py-2 text-sm font-medium transition ${
                    isConnected
                      ? 'border border-white/20 bg-transparent text-slate-300 hover:bg-white/5'
                      : 'bg-accent-500 text-white hover:bg-accent-400'
                  }`}
                >
                  {isConnected ? 'Disconnect' : 'Connect'}
                </button>
              </div>
            )
          })}
        </div>

        {count >= 1 && (
          <div className="mt-8 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-400"
            >
              Continue to Dashboard →
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
