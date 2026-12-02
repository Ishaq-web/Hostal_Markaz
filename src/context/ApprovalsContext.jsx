import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  APPROVALS_STORAGE_KEY,
  approvalRequests,
  computeApprovalStats,
} from '../data/approvalsData'
import { HOSTELS_STORAGE_KEY, formatHostelDate, initialHostelsList } from '../data/hostelsData'
import {
  NOTIFICATIONS_STORAGE_KEY,
  initialNotifications,
} from '../data/notificationsData'
import { PAYMENTS_STORAGE_KEY, initialPayments } from '../data/paymentsData'
import {
  SUBSCRIPTIONS_STORAGE_KEY,
  initialSubscriptions,
} from '../data/subscriptionsData'
import {
  createSequentialId,
  readCollection,
  writeCollection,
} from '../utils/localStore'

const ApprovalsContext = createContext(null)

function addMonths(date, count) {
  const next = new Date(date)
  next.setMonth(next.getMonth() + count)
  return next
}

function findHostelIndex(hostels, request) {
  if (request.hostelId) {
    const byId = hostels.findIndex((row) => row.id === request.hostelId)
    if (byId >= 0) return byId
  }
  const name = String(request.hostel || '').toLowerCase()
  const email = String(request.email || '').toLowerCase()
  const byEmail = hostels.findIndex(
    (row) => email && String(row.email || '').toLowerCase() === email,
  )
  if (byEmail >= 0) return byEmail
  return hostels.findIndex((row) => String(row.hostel || '').toLowerCase() === name)
}

function syncRelatedOnApprove(request) {
  const now = new Date()
  const startDate = formatHostelDate(now)
  const endDate = formatHostelDate(addMonths(now, 1))

  const subscriptions = readCollection(SUBSCRIPTIONS_STORAGE_KEY, initialSubscriptions)
  const existingSub = subscriptions.find(
    (row) =>
      (request.subscriptionId && row.id === request.subscriptionId) ||
      (row.hostel === request.hostel && row.plan === request.plan),
  )
  const subscription = {
    id: existingSub?.id || createSequentialId('SUB', subscriptions),
    hostel: request.hostel,
    plan: request.plan,
    amount: request.amount,
    startDate,
    endDate,
    status: 'Active',
    updatedAt: now.toISOString(),
  }
  const nextSubs = existingSub
    ? subscriptions.map((row) => (row.id === existingSub.id ? { ...row, ...subscription } : row))
    : [subscription, ...subscriptions]
  writeCollection(SUBSCRIPTIONS_STORAGE_KEY, nextSubs)

  const payments = readCollection(PAYMENTS_STORAGE_KEY, initialPayments)
  const existingPay = payments.find(
    (row) =>
      row.txnId === request.paymentId ||
      row.id === request.paymentId ||
      (row.hostel === request.hostel &&
        row.amount === request.amount &&
        row.status !== 'Paid'),
  )
  const payment = {
    id: existingPay?.id || createSequentialId('PAY', payments),
    hostel: request.hostel,
    method: request.paymentMethod || 'Bank Transfer',
    amount: request.amount,
    date: request.paymentDate || startDate,
    status: 'Paid',
    txnId: request.paymentId || existingPay?.txnId || '',
    updatedAt: now.toISOString(),
  }
  const nextPays = existingPay
    ? payments.map((row) => (row.id === existingPay.id ? { ...row, ...payment } : row))
    : [payment, ...payments]
  writeCollection(PAYMENTS_STORAGE_KEY, nextPays)

  const hostels = readCollection(HOSTELS_STORAGE_KEY, initialHostelsList)
  const hostelIndex = findHostelIndex(hostels, request)
  if (hostelIndex >= 0) {
    const nextHostels = [...hostels]
    nextHostels[hostelIndex] = {
      ...nextHostels[hostelIndex],
      status: 'Approved',
      activity: 'Active',
      plan: request.plan,
      updatedAt: now.toISOString(),
    }
    writeCollection(HOSTELS_STORAGE_KEY, nextHostels)
  } else {
    const created = {
      id: createSequentialId('HST', hostels),
      hostel: request.hostel,
      admin: request.owner || request.accountName || 'Hostel Admin',
      city: request.city || '',
      email: request.email || '',
      phone: '',
      address: request.city || '',
      plan: request.plan || 'Basic',
      status: 'Approved',
      activity: 'Active',
      date: startDate,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    }
    writeCollection(HOSTELS_STORAGE_KEY, [created, ...hostels])
  }

  const notifications = readCollection(NOTIFICATIONS_STORAGE_KEY, initialNotifications)
  const notification = {
    id: createSequentialId('NTF', notifications),
    title: 'Subscription approved',
    message: `${request.hostel} ${request.plan} plan was approved.`,
    type: 'Approval',
    date: startDate,
    status: 'Unread',
  }
  writeCollection(NOTIFICATIONS_STORAGE_KEY, [notification, ...notifications])
}

function syncRelatedOnReject(request, { reason, note } = {}) {
  const now = new Date()
  const date = formatHostelDate(now)

  const hostels = readCollection(HOSTELS_STORAGE_KEY, initialHostelsList)
  const hostelIndex = findHostelIndex(hostels, request)
  if (hostelIndex >= 0) {
    const nextHostels = [...hostels]
    nextHostels[hostelIndex] = {
      ...nextHostels[hostelIndex],
      status: 'Rejected',
      activity: 'Inactive',
      updatedAt: now.toISOString(),
    }
    writeCollection(HOSTELS_STORAGE_KEY, nextHostels)
  }

  const notifications = readCollection(NOTIFICATIONS_STORAGE_KEY, initialNotifications)
  const detail = [reason, note].filter(Boolean).join(' — ')
  const notification = {
    id: createSequentialId('NTF', notifications),
    title: 'Subscription rejected',
    message: detail
      ? `${request.hostel} request was rejected: ${detail}`
      : `${request.hostel} subscription request was rejected.`,
    type: 'Approval',
    date,
    status: 'Unread',
  }
  writeCollection(NOTIFICATIONS_STORAGE_KEY, [notification, ...notifications])
}

export function ApprovalsProvider({ children }) {
  const [approvals, setApprovals] = useState(() =>
    readCollection(APPROVALS_STORAGE_KEY, approvalRequests),
  )
  const [toast, setToast] = useState(null)

  useEffect(() => {
    writeCollection(APPROVALS_STORAGE_KEY, approvals)
  }, [approvals])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type })
  }, [])

  const getById = useCallback(
    (id) => {
      if (!id) return null
      const normalized = decodeURIComponent(id).replace(/^#/, '')
      return approvals.find((row) => row.id === normalized) || null
    },
    [approvals],
  )

  const deleteApproval = useCallback(
    (id) => {
      setApprovals((prev) => prev.filter((row) => row.id !== id))
      showToast('Request deleted successfully')
    },
    [showToast],
  )

  const approveRequest = useCallback(
    (id) => {
      const current = approvals.find((row) => row.id === id)
      if (!current) return null
      if (current.status !== 'Pending') {
        showToast('Only pending requests can be approved.', 'error')
        return null
      }

      const updated = {
        ...current,
        status: 'Approved',
        paymentStatus: 'Paid',
        updatedAt: new Date().toISOString(),
      }
      setApprovals((prev) => prev.map((row) => (row.id === id ? updated : row)))
      syncRelatedOnApprove(updated)
      showToast('Request approved successfully')
      return updated
    },
    [approvals, showToast],
  )

  const rejectRequest = useCallback(
    (id, payload = {}) => {
      const current = approvals.find((row) => row.id === id)
      if (!current) return null
      if (current.status !== 'Pending') {
        showToast('Only pending requests can be rejected.', 'error')
        return null
      }

      const updated = {
        ...current,
        status: 'Rejected',
        paymentStatus: 'Rejected',
        rejectionReason: payload.reason || '',
        rejectionNote: payload.note || '',
        updatedAt: new Date().toISOString(),
      }
      setApprovals((prev) => prev.map((row) => (row.id === id ? updated : row)))
      syncRelatedOnReject(updated, payload)
      showToast('Request rejected successfully')
      return updated
    },
    [approvals, showToast],
  )

  const stats = useMemo(() => computeApprovalStats(approvals), [approvals])

  const value = useMemo(
    () => ({
      approvals,
      stats,
      toast,
      showToast,
      clearToast: () => setToast(null),
      getById,
      deleteApproval,
      approveRequest,
      rejectRequest,
    }),
    [
      approvals,
      stats,
      toast,
      showToast,
      getById,
      deleteApproval,
      approveRequest,
      rejectRequest,
    ],
  )

  return <ApprovalsContext.Provider value={value}>{children}</ApprovalsContext.Provider>
}

export function useApprovals() {
  const context = useContext(ApprovalsContext)
  if (!context) {
    throw new Error('useApprovals must be used within ApprovalsProvider')
  }
  return context
}
