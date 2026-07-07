import { OrdersList } from '@/components/OrdersList'
import { getOrders } from '@/lib/api'

export default async function OrdersPage() {
  const data = await getOrders()

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-500">
        AI-scored risk for recent orders. Expand any row to see factors and recommended actions.
      </p>
      <OrdersList orders={data.orders} />
    </div>
  )
}
