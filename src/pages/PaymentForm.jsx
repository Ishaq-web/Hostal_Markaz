import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import RecordFormModal from '../components/common/RecordFormModal'
import AppToast from '../components/common/AppToast'
import { useLocalCollection } from '../hooks/useLocalCollection'
import { PAYMENTS_STORAGE_KEY, initialPayments } from '../data/paymentsData'
import { formatHostelDate } from '../data/hostelsData'
import { createSequentialId } from '../utils/localStore'
import { APP_ROUTES } from '../constants/navigation'

const PAYMENT_FIELDS = [
  { key: 'hostel', label: 'Hostel', required: true, placeholder: 'Sunrise Boys Hostel' },
  {
    key: 'method',
    label: 'Method',
    type: 'select',
    required: true,
    options: ['Bank Transfer', 'JazzCash', 'EasyPaisa', 'Card'],
    defaultValue: 'Bank Transfer',
  },
  { key: 'amount', label: 'Amount', required: true, placeholder: 'PKR 3,500' },
  {
    key: 'status',
    label: 'Status',
    type: 'select',
    required: true,
    options: ['Paid', 'Pending', 'Failed'],
    defaultValue: 'Pending',
  },
]

export default function PaymentForm() {
  const navigate = useNavigate()
  const { items, toast, clearToast, addItem } = useLocalCollection(
    PAYMENTS_STORAGE_KEY,
    initialPayments,
  )
  const [submitting, setSubmitting] = useState(false)

  const handleCreate = async (payload) => {
    if (submitting) return
    setSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 180))
      addItem({
        id: createSequentialId('PAY', items),
        ...payload,
        date: formatHostelDate(new Date()),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
      navigate(APP_ROUTES.payments)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <RecordFormModal
        asPage
        open
        title="Add Payment"
        description="Record a new hostel payment."
        fields={PAYMENT_FIELDS}
        submitLabel="Add Payment"
        submitting={submitting}
        backTo={APP_ROUTES.payments}
        onCancel={() => navigate(APP_ROUTES.payments)}
        onSubmit={handleCreate}
      />
      <AppToast toast={toast} onClose={clearToast} />
    </>
  )
}
