import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import RecordFormModal from '../components/common/RecordFormModal'
import AppToast from '../components/common/AppToast'
import { useLocalCollection } from '../hooks/useLocalCollection'
import { useStoredCollection } from '../hooks/useStoredCollection'
import {
  SUBSCRIPTIONS_STORAGE_KEY,
  initialSubscriptions,
} from '../data/subscriptionsData'
import {
  PLANS_STORAGE_KEY,
  addDurationToDate,
  formatCurrency,
  formatDurationLabel,
  initialPackages,
} from '../data/plansData'
import { formatHostelDate } from '../data/hostelsData'
import { createSequentialId } from '../utils/localStore'
import { APP_ROUTES } from '../constants/navigation'

export default function SubscriptionForm() {
  const navigate = useNavigate()
  const packages = useStoredCollection(PLANS_STORAGE_KEY, initialPackages)
  const { items, toast, clearToast, addItem } = useLocalCollection(
    SUBSCRIPTIONS_STORAGE_KEY,
    initialSubscriptions,
  )
  const [submitting, setSubmitting] = useState(false)

  const activePackages = useMemo(
    () => packages.filter((pkg) => pkg.status === 'Active'),
    [packages],
  )
  const planNames = useMemo(() => {
    const fromPackages = activePackages.map((pkg) => pkg.name)
    return Array.from(new Set([...fromPackages, 'Basic', 'Standard', 'Premium']))
  }, [activePackages])

  const fields = useMemo(
    () => [
      { key: 'hostel', label: 'Hostel', required: true, placeholder: 'Sunrise Boys Hostel' },
      {
        key: 'plan',
        label: 'Plan',
        type: 'select',
        required: true,
        options: planNames,
        defaultValue: planNames[0] || 'Standard',
      },
      {
        key: 'amount',
        label: 'Amount',
        required: true,
        placeholder: 'PKR 3,500',
        defaultValue: activePackages[0]
          ? formatCurrency(activePackages[0].finalPrice, activePackages[0].currency)
          : 'PKR 3,500',
      },
      {
        key: 'status',
        label: 'Status',
        type: 'select',
        required: true,
        options: ['Active', 'Pending', 'Expiring', 'Expired', 'Cancelled'],
        defaultValue: 'Active',
      },
    ],
    [planNames, activePackages],
  )

  const handleCreate = async (payload) => {
    if (submitting) return
    setSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 180))
      const matched =
        activePackages.find((pkg) => pkg.name === payload.plan) ||
        packages.find((pkg) => pkg.name === payload.plan || pkg.type === payload.plan)
      const start = new Date()
      const end = matched
        ? addDurationToDate(start, matched)
        : (() => {
            const fallback = new Date(start)
            fallback.setMonth(fallback.getMonth() + 1)
            return fallback
          })()

      addItem({
        id: createSequentialId('SUB', items),
        hostel: payload.hostel,
        plan: payload.plan,
        packageId: matched?.id || '',
        amount:
          payload.amount ||
          (matched ? formatCurrency(matched.finalPrice, matched.currency) : 'PKR 3,500'),
        duration: matched ? formatDurationLabel(matched) : 'Monthly',
        startDate: formatHostelDate(start),
        endDate: formatHostelDate(end),
        status: payload.status,
        paymentStatus: payload.status === 'Pending' ? 'Pending' : 'Paid',
        createdAt: start.toISOString(),
        updatedAt: start.toISOString(),
      })
      navigate(APP_ROUTES.subscriptions)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <RecordFormModal
        asPage
        open
        title="Add Subscription"
        description="Create a new hostel subscription plan."
        fields={fields}
        submitLabel="Add Subscription"
        submitting={submitting}
        backTo={APP_ROUTES.subscriptions}
        onCancel={() => navigate(APP_ROUTES.subscriptions)}
        onSubmit={handleCreate}
      />
      <AppToast toast={toast} onClose={clearToast} />
    </>
  )
}
