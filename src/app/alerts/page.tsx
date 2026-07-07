import { AlertsList } from '@/components/AlertsList'
import { getAlerts } from '@/lib/api'

export default async function AlertsPage() {
  const alerts = await getAlerts()

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-500">
        Cash warnings, risk alerts, payout updates, and reconciliation notifications in one place.
      </p>
      <AlertsList alerts={alerts} />
    </div>
  )
}
