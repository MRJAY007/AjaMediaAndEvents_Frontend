import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { occasions } from '../../data/Occasions'
import './Occasions.css'

// Subtle 3D tilt that follows the pointer
const tilt = e => {
  const c = e.currentTarget, r = c.getBoundingClientRect()
  c.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`)
  c.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 10}deg`)
}
const untilt = e => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg') }

// Optional props (the homepage passes none, so it behaves exactly as before):
//   onSelect   - when given, cards become buttons that call onSelect(occasionId)
//   selectedId - id of the currently selected occasion (highlighted)
//   subtitle   - replaces the paragraph under the heading
export default function Occasions({
  onSelect,
  selectedId,
  subtitle = 'From venue and decor to food and entertainment, we plan it all, so every celebration feels effortless.',
}) {
  const grid = useRef(null)
  const [show, setShow] = useState(false)
  const selectable = typeof onSelect === 'function'

  useEffect(() => {
    const io = new IntersectionObserver(([en]) => en.isIntersecting && (setShow(true), io.disconnect()), { threshold: 0.1 })
    grid.current && io.observe(grid.current)
    return () => io.disconnect()
  }, [])

  return (
    <section className="section occasions" id="occasions">
      <p className="occasions__eyebrow">Our celebrations</p>
      <h2 className="section__title">What is your <em>occasion?</em></h2>
      <p className="section__sub">{subtitle}</p>

      <div ref={grid} className={`occasions__grid ${show ? 'is-visible' : ''}`}>
        {occasions.map((o, i) => {
          const isSelected = selectable && o.id === selectedId
          const Tag = selectable ? 'button' : 'a'
          const tagProps = selectable
            ? { type: 'button', onClick: () => onSelect(o.id), 'aria-pressed': isSelected, 'aria-label': `Show ${o.title} decoration themes` }
            : { href: '#enquiry', 'aria-label': `Plan ${o.title}` }

          return (
            <Tag key={o.id} {...tagProps}
              className={`occ-card ${o.featured ? 'occ-card--featured' : ''} ${isSelected ? 'is-selected' : ''}`}
              style={{ '--i': i, '--tint': o.tint }} onMouseMove={tilt} onMouseLeave={untilt}>
              <img src={o.img} alt="" loading="lazy" onError={e => (e.target.style.display = 'none')} />
              <div className="occ-card__body">
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </div>
              <span className="occ-card__arrow">{isSelected ? <Check size={20} /> : <ArrowUpRight size={20} />}</span>
            </Tag>
          )
        })}
      </div>
    </section>
  )
}