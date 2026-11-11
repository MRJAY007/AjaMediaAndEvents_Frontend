import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { offerings } from '../../data/Offerings'
import './Offerings.css'

// Soft light that follows the cursor inside each card
const spot = e => {
  const c = e.currentTarget, r = c.getBoundingClientRect()
  c.style.setProperty('--mx', `${e.clientX - r.left}px`)
  c.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export default function Offerings() {
  const grid = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([en]) => en.isIntersecting && (setShow(true), io.disconnect()), { threshold: 0.15 })
    grid.current && io.observe(grid.current)
    return () => io.disconnect()
  }, [])

  return (
    <section className="section offerings" id="offerings">
      <p className="offerings__eyebrow">Beyond the event</p>
      <h2 className="section__title">Everything for your <em>celebration</em></h2>
      <p className="section__sub">Pick what you need: planning tools, entertainment, stationery, gifting and more.</p>

      <div ref={grid} className={`offerings__grid ${show ? 'is-visible' : ''}`}>
        {offerings.map(({ id, icon: Icon, title, text }, i) => (
          <a key={id} href="#enquiry" className="off-card" style={{ '--i': i }} onMouseMove={spot}>
            <span className="off-card__num">{String(i + 1).padStart(2, '0')}</span>
            <span className="off-card__icon"><Icon size={26} strokeWidth={1.6} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
            <span className="off-card__more">Explore <ArrowRight size={16} /></span>
          </a>
        ))}
      </div>
    </section>
  )
}