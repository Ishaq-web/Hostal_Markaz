import { Navigate } from 'react-router-dom'
import { APP_ROUTES } from '../constants/navigation'

/** Legacy path kept for compatibility — redirects to Approvals */
export default function Documents() {
  return <Navigate to={APP_ROUTES.approvals} replace />
}
