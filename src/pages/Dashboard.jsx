import { useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import StatCard from '../components/dashboard/StatCard'
import PaymentChart from '../components/dashboard/PaymentChart'
import SubscriptionChart from '../components/dashboard/SubscriptionChart'
import HostelGrowthChart from '../components/dashboard/HostelGrowthChart'
import DataTableCard from '../components/dashboard/DataTableCard'
import {
  stats,
  approvalRows,
  paymentRows,
  addedHostelRows,
} from '../data/dashboardData'

export default function Dashboard() {
  const { search = '' } = useOutletContext() || {}
  const query = search.trim().toLowerCase()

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
        <PaymentChart />
        <SubscriptionChart />
        <HostelGrowthChart />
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
