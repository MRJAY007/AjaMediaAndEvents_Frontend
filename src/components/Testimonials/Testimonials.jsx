import { useState } from 'react'
import { Play, Pause, Star, X, Quote } from 'lucide-react'
import { testimonials } from '../../data/Testimonials'
import './Testimonials.css'

function Card({ t, k, playing, onPlay, onClose, hidden }) {
  const on = playing === k
  return (
    <article className={`tm-card ${on ? 'is-on' : ''}`} style={{ '--tint': t.tint }} aria-hidden={hidden || undefined}>
      <span className="tm-card__tab" />
      <div className="tm-card__media">
        {on && t.video
          ? <video src={t.video} poster={t.poster} autoPlay controls playsInline onEnded={onClose} />
          : <img src={t.poster} alt="" loading="lazy" onError={e => (e.target.style.display = 'none')} />}
        {on && !t.video && (
          <div className="tm-card__full"><Quote size={28} /><p>{t.quote}</p></div>
        )}
        {on
          ? <button className="tm-card__btn" onClick={onClose} tabIndex={hidden ? -1 : 0} aria-label="Close video"><X size={18} /></button>
          : <button className="tm-card__btn tm-card__btn--play" onClick={() => onPlay(k)} tabIndex={hidden ? -1 : 0}
              aria-label={`Play ${t.name}'s testimonial`}><Play size={18} fill="currentColor" /></button>}
        {!on && (
          <div className="tm-card__info">
            <div className="tm-card__stars" aria-label="5 out of 5 stars">
              {[...Array(5)].map((_, i) => <Star key={i} size={13} fill="currentColor" />)}
            </div>
            <h3>{t.name}</h3>
            <span>{t.occasion}</span>
            <p>“{t.quote}”</p>
          </div>
        )}
      </div>
    </article>
  )
}

export default function Testimonials() {
  const [paused, setPaused] = useState(false)
  const [playing, setPlaying] = useState(null)
  const stopped = paused || playing !== null

  return (
    <section className="section section--beige tm" id="reviews">
      <p className="tm__eyebrow">Kind words</p>
      <h2 className="section__title">Our reviews of <em>customers</em></h2>
      <p className="section__sub">Hear it from the people whose celebrations we had the joy of creating.</p>

      <button className="tm__toggle" onClick={() => setPaused(p => !p)} aria-pressed={paused}>
        {paused ? <Play size={16} /> : <Pause size={16} />} {paused ? 'Play' : 'Pause'} slider
      </button>

      <div className="tm__viewport">
        <div className={`tm__track ${stopped ? 'is-stopped' : ''}`}>
          {[0, 1].map(copy => testimonials.map(t => (
            <Card key={`${copy}-${t.id}`} t={t} k={`${copy}-${t.id}`} playing={playing}
              onPlay={setPlaying} onClose={() => setPlaying(null)} hidden={copy === 1} />
          )))}
        </div>
      </div>
    </section>
  )
}