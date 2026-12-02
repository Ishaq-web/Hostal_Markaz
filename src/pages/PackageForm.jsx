import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import PackageFormModal from '../components/plans/PackageFormModal'
import AppToast from '../components/common/AppToast'
import { useLocalCollection } from '../hooks/useLocalCollection'
import {
  PLANS_STORAGE_KEY,
  initialPackages,
  normalizePackage,
} from '../data/plansData'
import { createSequentialId } from '../utils/localStore'
import { APP_ROUTES } from '../constants/navigation'

export default function PackageForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { items, toast, clearToast, addItem, updateItem } = useLocalCollection(
    PLANS_STORAGE_KEY,
    initialPackages,
  )
  const [submitting, setSubmitting] = useState(false)
  const mode = id ? 'edit' : 'create'
  const pkg = useMemo(
    () => (id ? items.find((row) => row.id === id) || null : null),
    [items, id],
  )

  if (mode === 'edit' && !pkg) {
    return (
      <div className="rounded-[24px] bg-white px-[24px] py-[40px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
        <p className="text-[15px] font-medium text-[#121212]">Package not found</p>
        <button
          type="button"
          onClick={() => navigate(APP_ROUTES.plans)}
          className="mt-[16px] rounded-full bg-[#00265C] px-[18px] py-[10px] text-[13px] font-semibold text-white"
        >
          Back to Plans
        </button>
      </div>
    )
  }

  const handleSave = async (payload) => {
    if (submitting) return
    setSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 180))
      if (mode === 'edit') {
        updateItem(
          pkg.id,
          normalizePackage(
            {
              ...pkg,
              ...payload,
              id: pkg.id,
              createdAt: pkg.createdAt,
              updatedAt: new Date().toISOString(),
            },
            items,
          ),
        )
        navigate(APP_ROUTES.packageDetails(pkg.id))
      } else {
        const withId = {
          ...payload,
          id: createSequentialId('PKG', items),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        const created = normalizePackage(withId, items)
        addItem(created)
        navigate(APP_ROUTES.packageDetails(created.id))
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PackageFormModal
        asPage
        open
        mode={mode}
        initialPackage={pkg}
        existingPackages={items}
        submitting={submitting}
        backTo={mode === 'edit' ? APP_ROUTES.packageDetails(id) : APP_ROUTES.plans}
        onCancel={() =>
          navigate(mode === 'edit' ? APP_ROUTES.packageDetails(id) : APP_ROUTES.plans)
        }
        onSubmit={handleSave}
      />
      <AppToast toast={toast} onClose={clearToast} />
    </>
  )
}
