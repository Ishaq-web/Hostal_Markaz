import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AppToast from '../components/common/AppToast'
import DetailsModal from '../components/common/DetailsModal'
import { useLocalCollection } from '../hooks/useLocalCollection'
import { ADMIN_ALERTS_STORAGE_KEY, SEED_ADMIN_ALERTS } from '../data/adminAlerts'
import { formatDate, resolveAudienceLabel } from '../services/adminAlertService'
import { APP_ROUTES } from '../constants/navigation'

export default function AdminAlertDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { items, toast, clearToast } = useLocalCollection(
    ADMIN_ALERTS_STORAGE_KEY,
    SEED_ADMIN_ALERTS,
  )

  const alert = useMemo(() => items.find((row) => row.id === id) || null, [items, id])

  if (!alert) {
    return (
      <DetailsModal
        asPage
        open
        title="Admin Alert Details"
        subtitle="Alert not found"
        fields={[]}
        backTo={APP_ROUTES.adminAlerts}
        onClose={() => navigate(APP_ROUTES.adminAlerts)}
      />
    )
  }

  return (
    <>
      <DetailsModal
        asPage
        open
        title="Admin Alert Details"
        subtitle={`ID: ${alert.alertCode || alert.id}`}
        status={alert.status}
        fields={[
          { label: 'Title', value: alert.title },
          { label: 'Category', value: alert.category },
          { label: 'Audience', value: resolveAudienceLabel(alert) },
          { label: 'Priority', value: alert.priority },
          { label: 'Publish Date', value: formatDate(alert.publishDate) },
          { label: 'Status', value: alert.status },
          { label: 'Message', value: alert.message, full: true },
        ]}
        backTo={APP_ROUTES.adminAlerts}
        primaryLabel="Edit Alert"
        onPrimary={() => navigate(APP_ROUTES.adminAlertEdit(alert.id))}
        onClose={() => navigate(APP_ROUTES.adminAlerts)}
      />
      <AppToast toast={toast} onClose={clearToast} />
    </>
  )
}
