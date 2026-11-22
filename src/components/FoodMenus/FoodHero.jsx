import { Link } from 'react-router-dom'
import { ArrowDown, Utensils } from 'lucide-react'
import { scrollToElement } from '../Decorations/scrollToElement'

const badges = ['Veg and non-veg', 'Live counters', 'Buffet or table service']

export default function FoodHero() {
  const viewMenus = e => {
    e.preventDefault()
    scrollToElement(document.getElementById('food-collections'))
  }

  return (
    <section className="food-hero" aria-labelledby="food-hero-title">
      <div className="food-hero__copy">
        <p className="food-hero__tag">Food Menus by AJA Media &amp; Events</p>
        <h1 id="food-hero-title">Food that makes every celebration taste like <em>home.</em></h1>
        <p className="food-hero__text">
          From a welcome drink to the last sweet, we plan and serve the whole meal. Pick a
          ready menu for your occasion, or browse the dishes and build your own.
        </p>
        <div className="food-hero__cta">
          <a className="food-btn food-btn--solid" href="#food-collections" onClick={viewMenus}>
            View Menus <ArrowDown size={18} />
          </a>
          <Link className="food-btn food-btn--ghost" to="/#enquiry">Get a Quote</Link>
        </div>
      </div>

      <div className="food-hero__frame">
        <div className="food-hero__photo">
          <Utensils size={64} strokeWidth={1.2} aria-hidden="true" />
          {/* Add your photo at public/images/food/hero.jpg */}
          <img
            src="/images/food/hero.jpg"
            alt="A celebration meal prepared by AJA Media & Events"
            decoding="async"
            onError={e => { e.currentTarget.style.display = 'none' }}
          />
        </div>
        {badges.map(label => (
          <span key={label} className="food-hero__badge">{label}</span>
        ))}
      </div>
    </section>
  )
}