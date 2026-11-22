import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../../data/Business'

export default function DecorationCTA() {
  return (
    <section className="dec-cta" aria-labelledby="dec-cta-title">
      <div className="dec-cta__panel">
        <span className="dec-cta__orb" aria-hidden="true" />
        <h2 id="dec-cta-title">Let’s Bring Your Dream Decoration to <em>Life</em></h2>
        <p>Tell us your vision, and let AJA Media &amp; Events make it a reality.</p>
        <div className="dec-cta__actions">
          <Link className="dec-btn dec-btn--gold" to="/#enquiry">Enquire Now</Link>
          <a className="dec-btn dec-btn--ghost" href={whatsappLink()} target="_blank" rel="noreferrer">
            <MessageCircle size={18} /> WhatsApp us
          </a>
        </div>
      </div>
    </section>
  )
}