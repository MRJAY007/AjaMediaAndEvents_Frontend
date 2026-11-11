import { lazy, Suspense } from 'react'
import { MessageCircle } from 'lucide-react'
import Imagegallery from './Imagegallery'
import './Hero.css'

const Balloons = lazy(() => import('./Balloons'))

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__photos"><Imagegallery /></div>
      <div className="hero__stage">
        <div className="hero__canvas" aria-hidden="true">
          <Suspense fallback={null}><Balloons /></Suspense>
        </div>
        <div className="hero__copy">
          <p className="hero__tag">AJA Media &amp; Events Managers</p>
          <h1>Every celebration deserves to feel <em>unforgettable.</em></h1>
          <p className="hero__text">From intimate kitty parties to grand weddings, we handle the decor,
            venue, food and every detail, so you can enjoy your day.</p>
          <div className="hero__cta">
            <a className="btn btn--solid" href="#enquiry">Plan my event</a>
            <a className="btn btn--ghost" href="https://wa.me/910000000000" target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}