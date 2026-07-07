import { CashflowChart } from '@/components/CashflowChart'
import { getCashflowForecast } from '@/lib/api'

export default async function CashflowPage() {
  const forecast = await getCashflowForecast(30)

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-500">
        Forward-looking cash position across all connected platforms. Toggle horizon to plan ahead.
      </p>
      <CashflowChart points={forecast.points} thresholdGbp={forecast.thresholdGbp} />
    </div>
  )
}
