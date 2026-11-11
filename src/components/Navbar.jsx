import { useState, useEffect } from 'react'
import { Camera, Globe, Menu, X } from 'lucide-react'
import './Navbar.css'

const links = [
  ['Decorations', '#occasions'], ['Venues', '#occasions'], ['Food Menus', '#offerings'],
  ['Event Support', '#offerings'], ['About Us', '#enquiry'],
]
const socials = [[Camera, 'Instagram', '#'], [Globe, 'Facebook', '#'], [Camera, 'YouTube', '#']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${solid ? 'nav--solid' : ''}`}>
      <a href="#top" className="nav__logo" aria-label="AJA Media & Events Managers">
        AJA<small>Media &amp; Events</small>
      </a>
      <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Main">
        {links.map(([t, h]) => <a key={t} href={h} onClick={() => setOpen(false)}>{t}</a>)}
      </nav>
      <div className="nav__social">
        {socials.map(([Icon, label, href]) => (
          <a key={label} href={href} aria-label={label}><Icon size={18} /></a>
        ))}
      </div>
      <button className="nav__toggle" onClick={() => setOpen(o => !o)}
        aria-expanded={open} aria-label="Toggle menu">
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}