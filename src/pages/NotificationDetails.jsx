import { useEffect, useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DetailsModal from '../components/common/DetailsModal'
import AppToast from '../components/common/AppToast'
import { useLocalCollection } from '../hooks/useLocalCollection'
import {
  NOTIFICATIONS_STORAGE_KEY,
  initialNotifications,
} from '../data/notificationsData'
import { APP_ROUTES } from '../constants/navigation'

export default function NotificationDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { items, toast, clearToast, updateItem, getById } = useLocalCollection(
    NOTIFICATIONS_STORAGE_KEY,
    initialNotifications,
  )
  const notification = useMemo(
    () => getById(id) || items.find((row) => row.id === id),
    [getById, items, id],
  )

  useEffect(() => {
    if (notification?.status === 'Unread') {
      updateItem(notification.id, { status: 'Read' })
    }
  }, [notification?.id])

  if (!notification) {
    return (
      <DetailsModal
        asPage
        open
        title="Notification Details"
        subtitle="Notification not found"
        fields={[]}
        backTo={APP_ROUTES.notifications}
        onClose={() => navigate(APP_ROUTES.notifications)}
      />
    )
  }

  return (
    <>
      <DetailsModal
        asPage
        open
        title="Notification Details"
        subtitle={`ID: ${notification.id}`}
        status={notification.status}
        fields={[
          { label: 'Title', value: notification.title },
          { label: 'Type', value: notification.type },
          { label: 'Date', value: notification.date },
          { label: 'Status', value: notification.status },
          { label: 'Message', value: notification.message, full: true },
        ]}
        backTo={APP_ROUTES.notifications}
        onClose={() => navigate(APP_ROUTES.notifications)}
      />
      <AppToast toast={toast} onClose={clearToast} />
    </>
  )
}
