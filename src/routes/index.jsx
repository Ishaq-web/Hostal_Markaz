import { Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import AuthLayout from '../layouts/AuthLayout'
import Dashboard from '../pages/Dashboard'
import Approvals from '../pages/Approvals'
import ApprovalDetails from '../pages/ApprovalDetails'
import Documents from '../pages/Documents'
import Hostels from '../pages/Hostels'
import HostelForm from '../pages/HostelForm'
import HostelDetailsPage from '../pages/HostelDetailsPage'
import Plans from '../pages/Plans'
import PackageForm from '../pages/PackageForm'
import PackageDetailsPage from '../pages/PackageDetailsPage'
import Subscriptions from '../pages/Subscriptions'
import SubscriptionForm from '../pages/SubscriptionForm'
import SubscriptionDetails from '../pages/SubscriptionDetails'
import Payments from '../pages/Payments'
import PaymentForm from '../pages/PaymentForm'
import PaymentDetails from '../pages/PaymentDetails'
import Notifications from '../pages/Notifications'
import NotificationDetails from '../pages/NotificationDetails'
import AdminAlerts from '../pages/AdminAlerts'
import AdminAlertForm from '../pages/AdminAlertForm'
import AdminAlertDetails from '../pages/AdminAlertDetails'
import Tickets from '../pages/Tickets'
import TicketForm from '../pages/TicketForm'
import TicketDetails from '../pages/TicketDetails'
import Profile from '../pages/Profile'
import Login from '../pages/Login'
import ForgotPassword from '../pages/ForgotPassword'
import ResetPassword from '../pages/ResetPassword'
import { APP_ROUTES } from '../constants/navigation'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="reset-password" element={<ResetPassword />} />
        <Route path="signup" element={<Navigate to={APP_ROUTES.login} replace />} />
      </Route>

      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to={APP_ROUTES.dashboard} replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="approvals" element={<Approvals />} />
        <Route path="approvals/:id" element={<ApprovalDetails />} />
        <Route path="documents" element={<Documents />} />

        <Route path="hostels" element={<Hostels />} />
        <Route path="hostels/new" element={<HostelForm />} />
        <Route path="hostels/:id" element={<HostelDetailsPage />} />
        <Route path="hostels/:id/edit" element={<HostelForm />} />

        <Route path="plans" element={<Plans />} />
        <Route path="plans/new" element={<PackageForm />} />
        <Route path="plans/:id" element={<PackageDetailsPage />} />
        <Route path="plans/:id/edit" element={<PackageForm />} />

        <Route path="subscriptions" element={<Subscriptions />} />
        <Route path="subscriptions/new" element={<SubscriptionForm />} />
        <Route path="subscriptions/:id" element={<SubscriptionDetails />} />

        <Route path="payments" element={<Payments />} />
        <Route path="payments/new" element={<PaymentForm />} />
        <Route path="payments/:id" element={<PaymentDetails />} />

        <Route path="notifications" element={<Notifications />} />
        <Route path="notifications/:id" element={<NotificationDetails />} />

        <Route path="admin-alerts" element={<AdminAlerts />} />
        <Route path="admin-alerts/add" element={<AdminAlertForm />} />
        <Route path="admin-alerts/edit/:id" element={<AdminAlertForm />} />
        <Route path="admin-alerts/:id" element={<AdminAlertDetails />} />

        <Route path="tickets" element={<Tickets />} />
        <Route path="tickets/new" element={<TicketForm />} />
        <Route path="tickets/:id" element={<TicketDetails />} />

        <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<Navigate to={APP_ROUTES.login} replace />} />
    </Routes>
  )
}
