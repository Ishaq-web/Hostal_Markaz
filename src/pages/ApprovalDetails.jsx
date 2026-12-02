import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { APP_ROUTES } from '../constants/navigation'
import { useApprovals } from '../context/ApprovalsContext'
import ApproveRequestModal from '../components/approvals/ApproveRequestModal'
import RejectRequestModal from '../components/approvals/RejectRequestModal'
import AppToast from '../components/common/AppToast'

function StatusBadge({ status }) {
  const styles = {
    Pending: 'bg-[#FFF4E5] text-[#F59E0B]',
    Approved: 'bg-[#EAF8F0] text-[#12B76A]',
    Rejected: 'bg-[#FDECEC] text-[#F04438]',
    Paid: 'bg-[#EAF8F0] text-[#12B76A]',
  }

  return (
    <span
      className={`inline-flex rounded-full px-[14px] py-[5px] text-[12px] font-semibold ${
        styles[status] || 'bg-gray-100 text-gray-600'
      }`}
    >
      {status}
    </span>
  )
}

function InfoField({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="text-[12px] font-medium text-[#98A2B3]">{label}</p>
      <p className="mt-[8px] truncate text-[14px] font-semibold text-[#121212]">{value}</p>
    </div>
  )
}

function DetailSection({ title, children }) {
  return (
    <section className="rounded-[20px] border border-[#EEF0F4] bg-white px-[22px] pt-[18px] pb-[20px] shadow-[0_4px_16px_rgba(16,24,40,0.04)]">
      <h2 className="pb-[14px] text-[15px] font-semibold text-[#121212]">{title}</h2>
      <div className="border-t border-[#EEF0F4] pt-[18px]">{children}</div>
    </section>
  )
}

export default function ApprovalDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getById, approveRequest, rejectRequest, toast, clearToast, showToast } =
    useApprovals()
  const request = useMemo(() => getById(id), [getById, id])
  const [approveOpen, setApproveOpen] = useState(false)
  const [rejectOpen, setRejectOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  if (!request) {
    return (
      <div className="rounded-[24px] bg-white px-[24px] py-[40px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
        <button
          type="button"
          onClick={() => navigate(APP_ROUTES.approvals)}
          className="mb-[18px] flex h-[36px] w-[36px] items-center justify-center rounded-full border border-[#E6EAF0] text-[#667085] transition-colors hover:border-[#00265C] hover:text-[#00265C]"
          aria-label="Back to Approvals"
        >
          <ArrowLeft size={16} strokeWidth={2} />
        </button>
        <p className="text-[15px] font-medium text-[#121212]">Request not found</p>
        <p className="mt-[6px] text-[13px] text-[#98A2B3]">
          The approval request you opened does not exist.
        </p>
      </div>
    )
  }

  const isPending = request.status === 'Pending'

  const handleApprove = async () => {
    if (submitting) return
    setSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 200))
      approveRequest(request.id)
      setApproveOpen(false)
      navigate(APP_ROUTES.approvals)
    } catch {
      showToast('Unable to approve request. Please try again.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const handleReject = async (payload) => {
    if (submitting) return
    if (!payload?.reason) {
      showToast('Please select a rejection reason.', 'error')
      return
    }
    setSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 200))
      rejectRequest(request.id, payload)
      setRejectOpen(false)
      navigate(APP_ROUTES.approvals)
    } catch {
      showToast('Unable to reject request. Please try again.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <div className="rounded-[24px] bg-white px-[24px] pt-[22px] pb-[24px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
        <div className="mb-[22px] flex items-center gap-[12px]">
          <button
            type="button"
            onClick={() => navigate(APP_ROUTES.approvals)}
            className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full border border-[#E6EAF0] text-[#667085] transition-colors hover:border-[#00265C] hover:text-[#00265C]"
            aria-label="Back to Approvals"
          >
            <ArrowLeft size={16} strokeWidth={2} />
          </button>
          <h1 className="text-[22px] leading-none font-bold tracking-[-0.02em] text-[#121212] sm:text-[24px]">
            Approval Details
          </h1>
        </div>

        <div className="mb-[18px] flex flex-wrap items-center justify-between gap-3">
          <p className="text-[15px] text-[#667085]">
            Request:{' '}
            <span className="font-semibold text-[#121212]">#{request.id}</span>
          </p>
          <StatusBadge status={request.status} />
        </div>

        <div className="flex flex-col gap-[14px]">
          <DetailSection title="Hostel Information">
            <div className="grid grid-cols-1 gap-y-[18px] gap-x-[16px] sm:grid-cols-2 xl:grid-cols-4">
              <InfoField label="Hostel Name" value={request.hostel} />
              <InfoField label="Owner Name" value={request.owner} />
              <InfoField label="City" value={request.city} />
              <InfoField label="Email" value={request.email} />
            </div>
          </DetailSection>

          <DetailSection title="Requested Subscription">
            <div className="grid grid-cols-1 gap-y-[18px] gap-x-[16px] sm:grid-cols-2 xl:grid-cols-4">
              <InfoField label="Plan" value={request.plan} />
              <InfoField label="Duration" value={request.duration} />
              <InfoField label="Amount" value={request.amount} />
              <InfoField label="Requested On" value={request.date} />
            </div>
          </DetailSection>

          <DetailSection title="Payment Information">
            <div className="grid grid-cols-1 gap-y-[18px] gap-x-[16px] sm:grid-cols-2 xl:grid-cols-4">
              <InfoField label="Payment Method" value={request.paymentMethod} />
              <InfoField label="Amount" value={request.amount} />
              <InfoField label="Payment ID" value={request.paymentId} />
              <InfoField label="Payment Date" value={request.paymentDate} />
              <InfoField label="Account Name" value={request.accountName} />
              <div className="min-w-0">
                <p className="text-[12px] font-medium text-[#98A2B3]">Payment Status</p>
                <div className="mt-[8px]">
                  <StatusBadge status={request.paymentStatus} />
                </div>
              </div>
            </div>
          </DetailSection>

          {request.status === 'Rejected' && (request.rejectionReason || request.rejectionNote) ? (
            <DetailSection title="Rejection Details">
              <div className="grid grid-cols-1 gap-y-[18px] gap-x-[16px] sm:grid-cols-2">
                <InfoField label="Reason" value={request.rejectionReason || '—'} />
                <InfoField label="Note" value={request.rejectionNote || '—'} />
              </div>
            </DetailSection>
          ) : null}
        </div>

        {isPending ? (
          <div className="mt-[22px] flex flex-wrap items-center justify-end gap-[10px]">
            <button
              type="button"
              onClick={() => setRejectOpen(true)}
              className="rounded-full border border-[#F04438] bg-white px-[22px] py-[10px] text-[13px] font-semibold text-[#F04438] transition-colors hover:bg-[#FDECEC]"
            >
              Reject
            </button>
            <button
              type="button"
              onClick={() => setApproveOpen(true)}
              className="rounded-full bg-[#00265C] px-[22px] py-[10px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D]"
            >
              Approved Request
            </button>
          </div>
        ) : (
          <p className="mt-[22px] text-right text-[13px] font-medium text-[#98A2B3]">
            This request has already been {request.status.toLowerCase()}.
          </p>
        )}
      </div>

      <ApproveRequestModal
        open={approveOpen}
        request={request}
        onCancel={() => {
          if (submitting) return
          setApproveOpen(false)
        }}
        onConfirm={handleApprove}
      />

      <RejectRequestModal
        open={rejectOpen}
        onCancel={() => {
          if (submitting) return
          setRejectOpen(false)
        }}
        onConfirm={handleReject}
      />

      <AppToast toast={toast} onClose={clearToast} />
    </>
  )
}
