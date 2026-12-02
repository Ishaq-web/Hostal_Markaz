import { useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import StatCard from '../components/dashboard/StatCard'
import PaymentChart from '../components/dashboard/PaymentChart'
import SubscriptionChart from '../components/dashboard/SubscriptionChart'
import HostelGrowthChart from '../components/dashboard/HostelGrowthChart'
import DataTableCard from '../components/dashboard/DataTableCard'
import { useApprovals } from '../context/ApprovalsContext'
import { useHostels } from '../context/HostelsContext'
import { useStoredCollection } from '../hooks/useStoredCollection'
import {
  buildGrowthPoints,
  buildPaymentBars,
  buildRecentApprovalRows,
  buildRecentHostelRows,
  buildRecentPaymentRows,
  buildSubscriptionSegments,
  computeDashboardStats,
} from '../data/dashboardData'
import { PAYMENTS_STORAGE_KEY, initialPayments } from '../data/paymentsData'
import {
  SUBSCRIPTIONS_STORAGE_KEY,
  initialSubscriptions,
} from '../data/subscriptionsData'

export default function Dashboard() {
  const { search = '' } = useOutletContext() || {}
  const query = search.trim().toLowerCase()
  const { hostels } = useHostels()
  const { approvals } = useApprovals()
  const payments = useStoredCollection(PAYMENTS_STORAGE_KEY, initialPayments)
  const subscriptions = useStoredCollection(
    SUBSCRIPTIONS_STORAGE_KEY,
    initialSubscriptions,
  )

  const stats = useMemo(
    () =>
      computeDashboardStats({
        hostels,
        approvals,
        payments,
        subscriptions,
      }),
    [hostels, approvals, payments, subscriptions],
  )

  const paymentBars = useMemo(() => buildPaymentBars(payments, 'Monthly'), [payments])
  const growthPoints = useMemo(() => buildGrowthPoints(hostels, 'Monthly'), [hostels])
  const subscriptionSegments = useMemo(
    () => buildSubscriptionSegments(subscriptions),
    [subscriptions],
  )

  const approvalRows = useMemo(() => buildRecentApprovalRows(approvals), [approvals])
  const paymentRows = useMemo(() => buildRecentPaymentRows(payments), [payments])
  const addedHostelRows = useMemo(() => buildRecentHostelRows(hostels), [hostels])

  const filterByHostel = useMemo(
    () => (row) => !query || row.hostel.toLowerCase().includes(query),
    [query],
  )

  return (
    <>
      <h1 className="mb-[20px] font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </div>

      <div className="mt-[16px] grid grid-cols-1 gap-[16px] lg:grid-cols-3">
        <PaymentChart
          payments={payments}
          initialBars={paymentBars}
        />
        <SubscriptionChart segments={subscriptionSegments} />
        <HostelGrowthChart
          hostels={hostels}
          initialPoints={growthPoints}
        />
      </div>

      <div className="mt-[16px] grid grid-cols-1 gap-[16px] lg:grid-cols-3">
        <DataTableCard
          title="Recent Approval Subscription"
          columns={[
            { key: 'hostel', label: 'Hostel' },
            { key: 'plan', label: 'Plan' },
            { key: 'status', label: 'Status' },
          ]}
          rows={approvalRows}
          filterFn={filterByHostel}
        />
        <DataTableCard
          title="Recent Payments"
          columns={[
            { key: 'hostel', label: 'Hostel' },
            { key: 'amount', label: 'Amount' },
            { key: 'status', label: 'Status' },
          ]}
          rows={paymentRows}
          filterFn={filterByHostel}
        />
        <DataTableCard
          title="Recently Added Hostels"
          columns={[
            { key: 'hostel', label: 'Hostel' },
            { key: 'city', label: 'City' },
            { key: 'status', label: 'Status' },
          ]}
          rows={addedHostelRows}
          filterFn={filterByHostel}
        />
      </div>
    </>
  )
}
