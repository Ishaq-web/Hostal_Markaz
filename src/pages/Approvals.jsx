import { useOutletContext } from 'react-router-dom'
import ApprovalStatCard from '../components/approvals/ApprovalStatCard'
import SubscriptionRequestsTable from '../components/approvals/SubscriptionRequestsTable'
import AppToast from '../components/common/AppToast'
import { useApprovals } from '../context/ApprovalsContext'

export default function Approvals() {
  const { search = '' } = useOutletContext() || {}
  const { stats, toast, clearToast, approvals, deleteApproval } = useApprovals()

  return (
    <>
      <h1 className="mb-[20px] font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
        Approvals
      </h1>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <ApprovalStatCard key={stat.id} {...stat} />
        ))}
      </div>

      <SubscriptionRequestsTable
        search={search}
        rows={approvals}
        onDelete={deleteApproval}
      />

      <AppToast toast={toast} onClose={clearToast} />
    </>
  )
}
