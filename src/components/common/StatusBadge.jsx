const STYLES = {
  Pending: 'bg-[#FFF4E5] text-[#F59E0B]',
  Approved: 'bg-[#EAF8F0] text-[#12B76A]',
  Rejected: 'bg-[#FDECEC] text-[#F04438]',
  Active: 'bg-[#EAF8F0] text-[#12B76A]',
  Inactive: 'bg-[#F2F4F7] text-[#667085]',
  Paid: 'bg-[#EAF8F0] text-[#12B76A]',
  Failed: 'bg-[#FDECEC] text-[#F04438]',
  Expired: 'bg-[#FDECEC] text-[#F04438]',
  Expiring: 'bg-[#FFF4E5] text-[#F59E0B]',
  Cancelled: 'bg-[#F2F4F7] text-[#667085]',
  Open: 'bg-[#EEF4FF] text-[#3538CD]',
  Resolved: 'bg-[#EAF8F0] text-[#12B76A]',
  Closed: 'bg-[#F2F4F7] text-[#667085]',
  Unread: 'bg-[#EEF4FF] text-[#3538CD]',
  Read: 'bg-[#F2F4F7] text-[#667085]',
  Published: 'bg-[#EAF8F0] text-[#12B76A]',
  Draft: 'bg-[#F2F4F7] text-[#667085]',
  Normal: 'bg-[#F2F4F7] text-[#667085]',
  Important: 'bg-[#FFF4E5] text-[#F59E0B]',
  Urgent: 'bg-[#FDECEC] text-[#F04438]',
}

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full px-[12px] py-[4px] text-[12px] font-semibold ${
        STYLES[status] || 'bg-gray-100 text-gray-600'
      }`}
    >
      {status}
    </span>
  )
}
