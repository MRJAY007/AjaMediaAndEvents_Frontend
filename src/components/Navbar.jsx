import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Camera, Globe, Menu, X } from 'lucide-react'
import './Navbar.css'

const links = [
  ['Home', '/home'],
  ['Decorations', '/decorations'],
  ['Food Menus', '/food-menus'],
  ['Gallery', '/gallery'],
  ['About Us', '/aboutus'],
  ['Contact Us', '/contactus'],
  ['Admin', '/admin']
];
const socials = [[Camera, 'Instagram', '#'], [Globe, 'Facebook', '#'], [Camera, 'YouTube', '#']]

// alwaysSolid: keeps the navbar background on pages whose top section is a dark photo
export default function Navbar({ alwaysSolid = false }) {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${solid || alwaysSolid ? 'nav--solid' : ''}`}>
      <Link to="/#top" className="nav__logo" aria-label="AJA Media & Events Managers">
        AJA<small>Media &amp; Events</small>
      </Link>
      <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Main">
        {links.map(([t, h]) => <Link key={t} to={h} onClick={() => setOpen(false)}>{t}</Link>)}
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