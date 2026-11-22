import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

// Dialog built on the browser's native <dialog>: it handles focus, Esc and the backdrop.
export function Modal({ open, onClose, title, size = 'md', children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog ref={ref} className={`adm-modal adm-modal--${size}`} aria-label={title}
      onClose={onClose} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      {open && (
        <div className="adm-modal__box">
          <header className="adm-modal__head">
            <h2>{title}</h2>
            <button type="button" className="adm-icon-btn" onClick={onClose} aria-label="Close"><X size={20} /></button>
          </header>
          <div className="adm-modal__content">{children}</div>
        </div>
      )}
    </dialog>
  )
}

export function StatusBadge({ status }) {
  return <span className={`adm-badge adm-badge--${status.toLowerCase()}`}>{status}</span>
}

export function PageHeader({ title, subtitle }) {
  return (
    <div className="adm-pagehead">
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}