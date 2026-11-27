
import { useEffect } from 'react'
import { Link, Navigate, NavLink, Outlet, Route, Routes, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Images, Users, LogOut } from 'lucide-react'
import { adminProfile, isLoggedIn, logout } from './adminApi'
import AdminLogin from './AdminLogin'
import Overview from './Overview'
import GalleryManager from './GalleryManager'
import Customers from './Customers'
import './admin.css'

const navItems = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/gallery', label: 'Gallery', icon: Images },
  { to: '/admin/customers', label: 'Customers', icon: Users },
]

function AdminLayout() {
  const navigate = useNavigate()

  if (!isLoggedIn()) {
    return <Navigate to="/admin/login" replace />
  }

  const onLogout = async () => {
    try {
      await logout()
    } catch (error) {
      console.error('Server logout failed:', error)
    } finally {
      navigate('/', { replace: true })
    }
  }

  return (
    <div className="adm">
      <header className="adm-top">
        <Link to="/admin" className="adm-logo" aria-label="AJA admin home">
          AJA<small>Admin</small>
        </Link>

        <div className="adm-top__right">
          <div className="adm-profile">
            <span className="adm-avatar" aria-hidden="true">
              {adminProfile.name[0]}
            </span>

            <span className="adm-profile__text">
              <strong>{adminProfile.name}</strong>
              <small>{adminProfile.role}</small>
            </span>
          </div>

          <button
            type="button"
            className="adm-btn adm-btn--ghost"
            onClick={onLogout}
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <div className="adm-body">
        <nav className="adm-side" aria-label="Admin sections">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className="adm-side__link"
            >
              <Icon size={20} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <main className="adm-main">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default function AdminApp() {
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)

    const previousTitle = document.title
    document.title = 'Admin | AJA Media & Events'

    return () => {
      meta.remove()
      document.title = previousTitle
    }
  }, [])

  return (
    <Routes>
      <Route path="login" element={<AdminLogin />} />

      <Route element={<AdminLayout />}>
        <Route index element={<Overview />} />
        <Route path="gallery" element={<GalleryManager />} />
        <Route path="customers" element={<Customers />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  )
}
