import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DetailsModal from '../components/common/DetailsModal'
import AppToast from '../components/common/AppToast'
import { useLocalCollection } from '../hooks/useLocalCollection'
import {
  SUBSCRIPTIONS_STORAGE_KEY,
  initialSubscriptions,
} from '../data/subscriptionsData'
import { APP_ROUTES } from '../constants/navigation'

export default function SubscriptionDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { items, toast, clearToast, updateItem, getById } = useLocalCollection(
    SUBSCRIPTIONS_STORAGE_KEY,
    initialSubscriptions,
  )
  const subscription = useMemo(
    () => getById(id) || items.find((row) => row.id === id),
    [getById, items, id],
  )

  if (!subscription) {
    return (
      <DetailsModal
        asPage
        open
        title="Subscription Details"
        subtitle="Subscription not found"
        fields={[]}
        backTo={APP_ROUTES.subscriptions}
        onClose={() => navigate(APP_ROUTES.subscriptions)}
      />
    )
  }

  return (
    <>
      <DetailsModal
        asPage
        open
        title="Subscription Details"
        subtitle={`ID: ${subscription.id}`}
        status={subscription.status}
        fields={[
          { label: 'Hostel', value: subscription.hostel },
          { label: 'Plan', value: subscription.plan },
          { label: 'Amount', value: subscription.amount },
          { label: 'Duration', value: subscription.duration },
          { label: 'Start Date', value: subscription.startDate },
          { label: 'End Date', value: subscription.endDate },
          { label: 'Payment Status', value: subscription.paymentStatus },
          { label: 'Status', value: subscription.status },
        ]}
        primaryLabel={subscription.status === 'Active' ? 'Mark Expiring' : 'Activate Plan'}
        backTo={APP_ROUTES.subscriptions}
        onPrimary={() => {
          updateItem(subscription.id, {
            status: subscription.status === 'Active' ? 'Expiring' : 'Active',
          })
          navigate(APP_ROUTES.subscriptions)
        }}
        onClose={() => navigate(APP_ROUTES.subscriptions)}
      />
      <AppToast toast={toast} onClose={clearToast} />
    </>
  )
}
