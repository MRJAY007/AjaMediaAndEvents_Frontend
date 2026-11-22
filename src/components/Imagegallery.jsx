import { useState, useEffect } from 'react'
import './Imagegallery.css'

const slides = [
  { src: '/images/manager.jpg', label: 'Meet our Director of Events' },
  { src: '/images/premises.jpg', label: 'Our premises' },
  { src: '/images/event-1.jpg', label: 'Wedding decor' },
  { src: '/images/event-2.jpg', label: 'Kitty party' },
  { src: '/images/event-3.jpg', label: 'Baby shower' },
]

export default function ImageGallery() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setI(n => (n + 1) % slides.length), 4000)
    return () => clearInterval(t)
  }, [paused])

  return (
    <div className="image_gallery" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      role="region" aria-roledescription="carousel" aria-label="AJA photos">
      {slides.map((s, n) => (
        <figure key={s.src} className={`gallery__slide ${n === i ? 'is-active' : ''}`} aria-hidden={n !== i}>
          <img src={s.src} alt={s.label} loading={n === 0 ? 'eager' : 'lazy'} onError={e => (e.target.style.display = 'none')} />
          <figcaption>{s.label}</figcaption>
        </figure>
      ))}
      <div className="gallery__dots">
        {slides.map((s, n) => (
          <button key={s.src} className={n === i ? 'is-active' : ''} onClick={() => setI(n)} aria-label={`Show ${s.label}`} />
        ))}
      </div>
    </div>
  )
} 