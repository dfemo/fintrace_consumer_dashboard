import {
  ALERTS,
  CASHFLOW_POINTS,
  CASH_THRESHOLD_GBP,
  CHANNEL_PROFIT,
  DASHBOARD_METRICS,
  MATCHED_TRANSACTIONS,
  MOCK_ORDERS,
  PAYOUTS,
  RECONCILIATION_SUMMARY,
  UNMATCHED_TRANSACTIONS,
} from './mock-data'

const API_BASE = '/api/v1'

export async function fetchApi<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, { cache: 'no-store' })
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json() as Promise<T>
}

export type DashboardSummary = {
  totalRevenueGbp: number
  netProfitGbp: number
  pendingPayoutsGbp: number
  openOrders: number
  totalBalanceGbp?: number
  channels?: { name: string; balanceGbp: number }[]
  lastSyncedAt?: string
}

export type CashflowPoint = {
  date: string
  projectedBalanceGbp: number
  lowerBoundGbp?: number
  upperBoundGbp?: number
}

export type CashflowForecast = {
  horizonDays: number
  points: CashflowPoint[]
  thresholdGbp: number
}

export type OrderRow = {
  id: string
  channel: string
  amountGbp: number
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical'
  riskScore?: number
  createdAt: string
  item?: string
  status?: string
  buyer?: string
  paymentMethod?: string
}

export type OrdersResponse = { orders: OrderRow[] }

export type Payout = {
  provider: string
  amountGbp: number
  daysUntil: number
  status: string
  statusColor: 'green' | 'amber' | 'red'
  reason: string
}

export type Alert = {
  id: string
  icon: string
  category: 'cash' | 'risk' | 'payout' | 'reconciliation' | 'profit'
  title: string
  description: string
  timestamp: string
  unread: boolean
  link: string
}

export async function getDashboardSummary(): Promise<DashboardSummary> {
  try {
    const data = await fetchApi<DashboardSummary>('/merchants/me/summary')
    return { ...DASHBOARD_METRICS, ...data }
  } catch {
    return {
      ...DASHBOARD_METRICS,
      totalBalanceGbp: 4200,
      channels: [
        { name: 'Shopify', balanceGbp: 2100 },
        { name: 'TikTok Shop', balanceGbp: 1400 },
        { name: 'Etsy', balanceGbp: 700 },
      ],
      lastSyncedAt: new Date().toISOString(),
    }
  }
}

export async function getCashflowForecast(days = 30): Promise<CashflowForecast> {
  try {
    const data = await fetchApi<CashflowForecast>(`/finance/cashflow/forecast?days=${days}`)
    return { ...data, thresholdGbp: data.thresholdGbp ?? CASH_THRESHOLD_GBP }
  } catch {
    return {
      horizonDays: days,
      thresholdGbp: CASH_THRESHOLD_GBP,
      points: CASHFLOW_POINTS.slice(0, days + 1),
    }
  }
}

export async function getOrders(): Promise<OrdersResponse> {
  try {
    return await fetchApi<OrdersResponse>('/orders')
  } catch {
    return { orders: MOCK_ORDERS }
  }
}

export async function getPayouts(): Promise<Payout[]> {
  try {
    return await fetchApi<Payout[]>('/finance/payouts')
  } catch {
    return PAYOUTS
  }
}

export async function getAlerts(): Promise<Alert[]> {
  try {
    return await fetchApi<Alert[]>('/alerts')
  } catch {
    return ALERTS
  }
}

export function getReconciliationData() {
  return {
    summary: RECONCILIATION_SUMMARY,
    matched: MATCHED_TRANSACTIONS,
    unmatched: UNMATCHED_TRANSACTIONS,
  }
}

export function getChannelProfit() {
  return CHANNEL_PROFIT
}
