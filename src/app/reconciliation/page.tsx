import { ReconciliationTabs } from '@/components/ReconciliationTabs'
import { getReconciliationData } from '@/lib/api'

export default function ReconciliationPage() {
  const { summary, matched, unmatched } = getReconciliationData()

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-500">
        Automated matching of orders to payments. Review unmatched items to keep your books clean.
      </p>
      <ReconciliationTabs matched={matched} unmatched={unmatched} summary={summary} />
    </div>
  )
}
