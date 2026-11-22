import { useState } from 'react'
import {  Navigate, useNavigate } from 'react-router-dom'
import { } from 'lucide-react'
import { isLoggedIn, login } from './adminApi'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (isLoggedIn()) return <Navigate to="/admin" replace />

  const onSubmit = async e => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await login(email, password)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <div className="adm adm-login">
      <form className="adm-login__card" onSubmit={onSubmit} noValidate>
        <div className="adm-logo adm-logo--center">AJA<small>Admin</small></div>
        <h1>Welcome back</h1>
        <p className="adm-login__sub">Sign in to manage your gallery and enquiries.</p>

        <div className="adm-field">
          <label htmlFor="admin-email">Email</label>
          <input id="admin-email" type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="adm-field">
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        {error && <p className="adm-error" role="alert">{error}</p>}

        <button type="submit" className="adm-btn adm-btn--primary adm-btn--block" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>

       <p className="adm-demo-note">

  Real admin login comes with the backend.
</p>
      </form>
    </div>
  )
}