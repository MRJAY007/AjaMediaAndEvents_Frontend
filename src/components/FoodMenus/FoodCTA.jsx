import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../../data/Business'

export default function FoodCTA() {
  return (
    <section className="food-cta" aria-labelledby="food-cta-title">
      <div className="food-cta__panel">
        <h2 id="food-cta-title">Let’s plan the menu for your <em>celebration</em></h2>
        <p>Tell us your guest count and the dishes you love, and we will put together a menu that suits your event.</p>
        <div className="food-cta__actions">
          <Link className="food-btn food-btn--gold" to="/#enquiry">Get a Quote</Link>
          <a className="food-btn food-btn--ghost-light" href={whatsappLink()} target="_blank" rel="noreferrer">
            <MessageCircle size={18} /> WhatsApp us
          </a>
        </div>
      </div>
    </section>
  )
}