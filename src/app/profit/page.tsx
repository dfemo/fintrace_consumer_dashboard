import { ProfitView } from '@/components/ProfitView'
import { getChannelProfit } from '@/lib/api'

export default function ProfitPage() {
  const channels = getChannelProfit()

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-500">
        True profit after platform fees, payment processing, refunds, and ad spend — per channel.
      </p>
      <ProfitView channels={channels} />
    </div>
  )
}
