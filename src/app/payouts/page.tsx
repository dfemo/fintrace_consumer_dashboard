import { PayoutTracker } from '@/components/PayoutTracker'
import { getPayouts } from '@/lib/api'

export default async function PayoutsPage() {
  const payouts = await getPayouts()

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-500">
        Upcoming payouts from Shopify, PayPal, TikTok Shop, Stripe, and Etsy.
      </p>
      <PayoutTracker payouts={payouts} />
    </div>
  )
}
