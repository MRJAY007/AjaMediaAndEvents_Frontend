import { Link } from 'react-router-dom'
import { ArrowDown } from 'lucide-react'
import { scrollToElement } from './scrollToElement'

export default function DecorationHero() {
  const exploreThemes = e => {
    e.preventDefault()
    scrollToElement(document.getElementById('occasions'))
  }

  return (
    <section className="dec-hero" aria-labelledby="dec-hero-title">
      
      {/* Clean div, no inline styles */}
      <div className="dec-hero__bg" aria-hidden="true" />

      <span className="dec-hero__orb dec-hero__orb--1" aria-hidden="true" />
      <span className="dec-hero__orb dec-hero__orb--2" aria-hidden="true" />
      <span className="dec-hero__orb dec-hero__orb--3" aria-hidden="true" />

      <div className="dec-hero__content">
        <p className="dec-hero__tag">Event Decoration by AJA Media &amp; Events</p>
        <h1 id="dec-hero-title">
          We Create Beautiful Spaces &amp; <em>Unforgettable Moments</em>
        </h1>
        <p className="dec-hero__text">
          From floral mandaps and glowing stages to balloon arches and candlelit dinners, we design
          and set up every detail so your venue looks the way you imagined it.
        </p>
        <div className="dec-hero__cta">
          <a className="dec-btn dec-btn--gold" href="#occasions" onClick={exploreThemes}>
            Explore Themes <ArrowDown size={18} />
          </a>
          <Link className="dec-btn dec-btn--ghost" to="/#enquiry">Enquire Now</Link>
        </div>
      </div>
    </section>
  )
}