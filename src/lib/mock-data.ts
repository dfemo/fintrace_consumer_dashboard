import type { OrderRow } from './api'

export const PERSONA = {
  name: 'Amara Osei',
  initials: 'AO',
  plan: 'Free',
} as const

export const DASHBOARD_METRICS = {
  totalRevenueGbp: 9340,
  netProfitGbp: 6102,
  pendingPayoutsGbp: 2480,
  openOrders: 47,
} as const

export const MOCK_ORDERS: OrderRow[] = [
  { id: 'ORD-1491', channel: 'TikTok Shop', amountGbp: 89.99, riskLevel: 'Critical', riskScore: 91, createdAt: '2026-07-06T01:14:00Z', item: 'Vitamin C Serum', status: 'Awaiting review', buyer: 'JK', paymentMethod: 'Klarna' },
  { id: 'ORD-1489', channel: 'Shopify', amountGbp: 124.5, riskLevel: 'High', riskScore: 84, createdAt: '2026-07-05T22:30:00Z', item: 'Linen Dress', status: 'Processing', buyer: 'MT', paymentMethod: 'Card' },
  { id: 'ORD-1487', channel: 'Etsy', amountGbp: 34.0, riskLevel: 'High', riskScore: 72, createdAt: '2026-07-05T18:45:00Z', item: 'Handmade Candle', status: 'Processing', buyer: 'PL', paymentMethod: 'PayPal' },
  { id: 'ORD-1485', channel: 'Shopify', amountGbp: 67.99, riskLevel: 'Medium', riskScore: 52, createdAt: '2026-07-05T14:20:00Z', item: 'Cotton Tee', status: 'Shipped', buyer: 'RS', paymentMethod: 'Card' },
  { id: 'ORD-1483', channel: 'TikTok Shop', amountGbp: 45.0, riskLevel: 'Medium', riskScore: 48, createdAt: '2026-07-05T11:00:00Z', item: 'Face Mask Set', status: 'Shipped', buyer: 'AN', paymentMethod: 'Apple Pay' },
  { id: 'ORD-1481', channel: 'Etsy', amountGbp: 28.5, riskLevel: 'Medium', riskScore: 40, createdAt: '2026-07-04T16:30:00Z', item: 'Ceramic Mug', status: 'Delivered', buyer: 'DW', paymentMethod: 'Etsy Payments' },
  { id: 'ORD-1479', channel: 'Shopify', amountGbp: 156.0, riskLevel: 'Medium', riskScore: 65, createdAt: '2026-07-04T09:15:00Z', item: 'Summer Bundle', status: 'Delivered', buyer: 'HC', paymentMethod: 'Card' },
  { id: 'ORD-1477', channel: 'TikTok Shop', amountGbp: 22.99, riskLevel: 'Low', riskScore: 18, createdAt: '2026-07-03T20:00:00Z', item: 'Lip Balm', status: 'Delivered', buyer: 'EF', paymentMethod: 'Card' },
  { id: 'ORD-1475', channel: 'Shopify', amountGbp: 89.0, riskLevel: 'Low', riskScore: 12, createdAt: '2026-07-03T12:00:00Z', item: 'Tote Bag', status: 'Delivered', buyer: 'BG', paymentMethod: 'Card' },
  { id: 'ORD-1473', channel: 'Etsy', amountGbp: 41.0, riskLevel: 'Low', riskScore: 25, createdAt: '2026-07-02T15:45:00Z', item: 'Wall Print', status: 'Delivered', buyer: 'QW', paymentMethod: 'PayPal' },
]

export const ORDER_RISK_DETAILS: Record<string, { factors: string[]; action: string; refundProbability?: number }> = {
  'ORD-1491': {
    factors: ['Klarna payment method — higher refund rate', 'Late-night order (1:14am)', 'New buyer, no purchase history'],
    action: 'Request signature delivery before shipping',
    refundProbability: 78,
  },
  'ORD-1489': {
    factors: ['High-value order from new IP region', 'Express shipping requested', 'Card declined once before success'],
    action: 'Verify shipping address before dispatch',
    refundProbability: 45,
  },
  'ORD-1487': {
    factors: ['PayPal buyer protection eligible', 'Multiple items in single order', 'Buyer account created this week'],
    action: 'Delay shipment 24 hours for fraud check',
    refundProbability: 38,
  },
}

export const CASHFLOW_POINTS = Array.from({ length: 31 }, (_, i) => {
  const day = i
  let balance: number
  if (day <= 10) {
    balance = 4200 - (day / 10) * 3860
  } else {
    balance = 340 + ((day - 10) / 18) * 5460
  }
  return {
    date: new Date(Date.now() + day * 86400000).toISOString().slice(0, 10),
    projectedBalanceGbp: Math.round(balance),
    lowerBoundGbp: Math.round(balance * 0.85),
    upperBoundGbp: Math.round(balance * 1.12),
  }
})

export const CASH_THRESHOLD_GBP = 500

export const PAYOUTS = [
  { provider: 'Shopify Payments', amountGbp: 1240, daysUntil: 3, status: 'On Track', statusColor: 'green' as const, reason: 'Standard payout schedule — no holds detected.' },
  { provider: 'PayPal', amountGbp: 1400, daysUntil: 8, status: 'Reserve Hold', statusColor: 'amber' as const, reason: 'PayPal has placed a 21-day reserve on 30% of funds due to account age.' },
  { provider: 'TikTok Shop', amountGbp: 680, daysUntil: 12, status: 'On Track', statusColor: 'green' as const, reason: 'Payout scheduled per TikTok Shop settlement cycle.' },
  { provider: 'Stripe', amountGbp: 310, daysUntil: 2, status: 'On Track', statusColor: 'green' as const, reason: 'Next automatic payout on standard 2-day rolling schedule.' },
  { provider: 'Etsy', amountGbp: 150, daysUntil: 5, status: 'Below minimum threshold', statusColor: 'red' as const, reason: 'Balance below Etsy minimum payout threshold of £200. Top up or wait for more sales.' },
]

export const RECONCILIATION_SUMMARY = {
  totalTransactions: 312,
  autoMatched: 291,
  needsReview: 21,
}

export const MATCHED_TRANSACTIONS = [
  { orderId: 'ORD-1475', channel: 'Shopify', orderAmount: 89.0, paymentReceived: 89.0, fees: 2.67, netDeposited: 86.33 },
  { orderId: 'ORD-1473', channel: 'Etsy', orderAmount: 41.0, paymentReceived: 41.0, fees: 3.28, netDeposited: 37.72 },
  { orderId: 'ORD-1477', channel: 'TikTok Shop', orderAmount: 22.99, paymentReceived: 22.99, fees: 1.15, netDeposited: 21.84 },
  { orderId: 'ORD-1479', channel: 'Shopify', orderAmount: 156.0, paymentReceived: 156.0, fees: 4.68, netDeposited: 151.32 },
  { orderId: 'ORD-1481', channel: 'Etsy', orderAmount: 28.5, paymentReceived: 28.5, fees: 2.28, netDeposited: 26.22 },
  { orderId: 'ORD-1483', channel: 'TikTok Shop', orderAmount: 45.0, paymentReceived: 45.0, fees: 2.25, netDeposited: 42.75 },
  { orderId: 'ORD-1485', channel: 'Shopify', orderAmount: 67.99, paymentReceived: 67.99, fees: 2.04, netDeposited: 65.95 },
  { orderId: 'ORD-1487', channel: 'Etsy', orderAmount: 34.0, paymentReceived: 34.0, fees: 2.72, netDeposited: 31.28 },
]

export const UNMATCHED_TRANSACTIONS = [
  { id: 'UNM-001', reason: 'Payment received but no matching order found', amount: 52.0, channel: 'PayPal', date: '2026-07-04' },
  { id: 'UNM-002', reason: 'Refund logged but original order not in system', amount: -28.5, channel: 'Shopify', date: '2026-07-03' },
  { id: 'UNM-003', reason: 'Duplicate payment detected for same order', amount: 89.0, channel: 'Stripe', date: '2026-07-02' },
  { id: 'UNM-004', reason: 'Currency mismatch — USD payment, GBP order', amount: 45.0, channel: 'Etsy', date: '2026-07-01' },
  { id: 'UNM-005', reason: 'Partial refund not linked to parent order', amount: -15.0, channel: 'TikTok Shop', date: '2026-06-30' },
]

export const CHANNEL_PROFIT = [
  { channel: 'Shopify', grossRevenue: 4200, platformFees: 420, processorFees: 252, refunds: 120, advertising: 300, netProfit: 3108, margin: 74 },
  { channel: 'TikTok Shop', grossRevenue: 3140, platformFees: 471, processorFees: 157, refunds: 94, advertising: 534, netProfit: 1884, margin: 60 },
  { channel: 'Etsy', grossRevenue: 2000, platformFees: 260, processorFees: 120, refunds: 180, advertising: 1520, netProfit: -80, margin: -4 },
]

export const ALERTS = [
  { id: '1', icon: '🚨', category: 'risk' as const, title: 'High-Risk Order', description: 'Order #1489 scored 84/100. Review before shipping.', timestamp: '2 mins ago', unread: true, link: '/orders' },
  { id: '2', icon: '💰', category: 'cash' as const, title: 'Cash Warning', description: 'Balance projected to drop below £500 in 10 days.', timestamp: '1 hour ago', unread: true, link: '/cashflow' },
  { id: '3', icon: '⏱', category: 'payout' as const, title: 'Payout Delay', description: 'PayPal reserve hold extended by 5 days. New expected date: 14 Jul.', timestamp: '3 hours ago', unread: true, link: '/payouts' },
  { id: '4', icon: '📊', category: 'reconciliation' as const, title: 'Reconciliation Complete', description: '312 transactions processed. 21 need review.', timestamp: 'Today 6:00am', unread: false, link: '/reconciliation' },
  { id: '5', icon: '📊', category: 'profit' as const, title: 'True Profit Update', description: 'Etsy margin dropped to -4% this month.', timestamp: 'Yesterday', unread: false, link: '/profit' },
  { id: '6', icon: '💰', category: 'cash' as const, title: 'Weekly Cash Summary', description: 'Your cash position improved by £840 this week.', timestamp: '2 days ago', unread: false, link: '/cashflow' },
  { id: '7', icon: '⏱', category: 'payout' as const, title: 'Stripe Payout Sent', description: '£310 deposited to your bank account.', timestamp: '3 days ago', unread: false, link: '/payouts' },
  { id: '8', icon: '🚨', category: 'risk' as const, title: 'Medium Risk Order', description: 'Order #1485 flagged for address verification.', timestamp: '4 days ago', unread: false, link: '/orders' },
  { id: '9', icon: '📊', category: 'reconciliation' as const, title: 'Unmatched Payment', description: '£52 PayPal payment needs manual review.', timestamp: '5 days ago', unread: false, link: '/reconciliation' },
  { id: '10', icon: '💰', category: 'cash' as const, title: 'Threshold Updated', description: 'Your minimum cash threshold is set to £500.', timestamp: '1 week ago', unread: false, link: '/cashflow' },
]

export const PLATFORMS = [
  { id: 'shopify', name: 'Shopify', initials: 'Sh', color: '#96bf48' },
  { id: 'tiktok', name: 'TikTok Shop', initials: 'TT', color: '#010101' },
  { id: 'paypal', name: 'PayPal', initials: 'PP', color: '#003087' },
  { id: 'stripe', name: 'Stripe', initials: 'St', color: '#635bff' },
  { id: 'etsy', name: 'Etsy', initials: 'Et', color: '#f56400' },
]
