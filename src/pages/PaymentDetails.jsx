import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DetailsModal from '../components/common/DetailsModal'
import AppToast from '../components/common/AppToast'
import { useLocalCollection } from '../hooks/useLocalCollection'
import { PAYMENTS_STORAGE_KEY, initialPayments } from '../data/paymentsData'
import { APP_ROUTES } from '../constants/navigation'

export default function PaymentDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { items, toast, clearToast, updateItem, getById } = useLocalCollection(
    PAYMENTS_STORAGE_KEY,
    initialPayments,
  )
  const payment = useMemo(() => getById(id) || items.find((row) => row.id === id), [getById, items, id])

  if (!payment) {
    return (
      <DetailsModal
        asPage
        open
        title="Payment Details"
        subtitle="Payment not found"
        fields={[]}
        backTo={APP_ROUTES.payments}
        onClose={() => navigate(APP_ROUTES.payments)}
      />
    )
  }

  return (
    <>
      <DetailsModal
        asPage
        open
        title="Payment Details"
        subtitle={`ID: ${payment.id}`}
        status={payment.status}
        fields={[
          { label: 'Hostel', value: payment.hostel },
          { label: 'Method', value: payment.method },
          { label: 'Amount', value: payment.amount },
          { label: 'Date', value: payment.date },
          { label: 'Status', value: payment.status },
          ...(payment.txnId ? [{ label: 'Txn ID', value: payment.txnId }] : []),
        ]}
        primaryLabel={payment.status === 'Paid' ? undefined : 'Mark as Paid'}
        backTo={APP_ROUTES.payments}
        onPrimary={() => {
          updateItem(payment.id, { status: 'Paid' })
          navigate(APP_ROUTES.payments)
        }}
        onClose={() => navigate(APP_ROUTES.payments)}
      />
      <AppToast toast={toast} onClose={clearToast} />
    </>
  )
}
