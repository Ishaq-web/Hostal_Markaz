import { Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import Dashboard from '../pages/Dashboard'
import Approvals from '../pages/Approvals'
import ApprovalDetails from '../pages/ApprovalDetails'
import Documents from '../pages/Documents'
import Hostels from '../pages/Hostels'
import Subscriptions from '../pages/Subscriptions'
import Payments from '../pages/Payments'
import Notifications from '../pages/Notifications'
import Tickets from '../pages/Tickets'
import Profile from '../pages/Profile'
import { APP_ROUTES } from '../constants/navigation'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to={APP_ROUTES.dashboard} replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="approvals" element={<Approvals />} />
        <Route path="approvals/:id" element={<ApprovalDetails />} />
        <Route path="documents" element={<Documents />} />
        <Route path="hostels" element={<Hostels />} />
        <Route path="subscriptions" element={<Subscriptions />} />
        <Route path="payments" element={<Payments />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="tickets" element={<Tickets />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<Navigate to={APP_ROUTES.dashboard} replace />} />
    </Routes>
  )
}
