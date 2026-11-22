import { Link } from 'react-router-dom'
import { Camera, Flower2, Utensils, MapPin, ClipboardCheck, ArrowUpRight, Phone, Mail, MessageCircle } from 'lucide-react'
import Navbar from '../components/Navbar'
import Whatsappbutton from '../components/Whatsappbutton/Whatsappbutton'
import { business, whatsappLink } from '../data/Business'
import { story, values, services, steps, gallery } from '../data/aboutData'
import './AboutUs.css'

const serviceIcons = { decor: Flower2, food: Utensils, venue: MapPin, support: ClipboardCheck }

// A photo frame that shows a camera icon until your photo is added
function PhotoSlot({ src, alt, className = '' }) {
  return (
    <div className={`photo-slot ${className}`}>
      <Camera size={40} strokeWidth={1.2} aria-hidden="true" />
      <img src={src} alt={alt} loading="lazy" decoding="async"
        onError={e => { e.currentTarget.style.display = 'none' }} />
    </div>
  )
}

export default function AboutUs() {
  return (
    <div className="about-page">
      <Navbar />
      <main>
        {/* Story */}
        <section className="about-hero" aria-labelledby="about-title">
          <div className="about-hero__copy">
            <p className="about-tag">{story.tag}</p>
            <h1 id="about-title">We turn your occasions into <em>memories</em> you will keep.</h1>
            {story.paragraphs.map(p => <p key={p} className="about-hero__text">{p}</p>)}
            <div className="about-hero__cta">
              <Link className="about-btn about-btn--solid" to="/#enquiry">Plan my event</Link>
              <Link className="about-btn about-btn--ghost" to="/decorations">See our work</Link>
            </div>
          </div>
          <div className="about-collage">
            <PhotoSlot src={story.officePhoto} alt="The AJA Media & Events office" className="about-collage__main" />
            <PhotoSlot src={story.teamPhoto} alt="The AJA Media & Events team" className="about-collage__small" />
          </div>
        </section>

        {/* Values */}
        <section className="about-band" aria-labelledby="band-title">
          <h2 id="band-title">One team for every part of your <em>celebration.</em></h2>
          <div className="about-band__grid">
            {values.map(v => (
              <div key={v.title} className="about-band__item">
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Services */}
        <section className="about-section" aria-labelledby="services-title">
          <div className="about-head">
            <h2 id="services-title">What we <em>do</em></h2>
            <span className="about-orn" aria-hidden="true" />
          </div>
          <div className="about-services">
            {services.map(s => {
              const Icon = serviceIcons[s.icon]
              return (
                <Link key={s.title} to={s.to} className="about-service">
                  <span className="about-service__icon"><Icon size={24} /></span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="about-service__more">Explore <ArrowUpRight size={16} /></span>
                </Link>
              )
            })}
          </div>
        </section>

        {/* Steps */}
        <section className="about-section about-section--tint" aria-labelledby="steps-title">
          <div className="about-head">
            <h2 id="steps-title">How we <em>work</em></h2>
            <span className="about-orn" aria-hidden="true" />
          </div>
          <ol className="about-steps">
            {steps.map(s => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Gallery */}
        <section className="about-section" aria-labelledby="gallery-title">
          <div className="about-head">
            <h2 id="gallery-title">A look behind the <em>scenes</em></h2>
            <span className="about-orn" aria-hidden="true" />
          </div>
          <div className="about-gallery">
            {gallery.map(g => (
              <figure key={g.caption}>
                <PhotoSlot src={g.img} alt={g.caption} />
                <figcaption>{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="about-cta" aria-labelledby="about-cta-title">
          <div className="about-cta__panel">
            <h2 id="about-cta-title">Let’s plan something beautiful <em>together</em></h2>
            <p>Tell us about your event and we will get back to you with ideas.</p>
            <div className="about-cta__actions">
              <Link className="about-btn about-btn--gold" to="/#enquiry">Contact Us</Link>
              <a className="about-btn about-btn--light" href={whatsappLink()} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> WhatsApp us
              </a>
            </div>
            <ul className="about-cta__info">
              <li><Phone size={16} /> <a href={`tel:${business.phone.replace(/\s/g, '')}`}>{business.phone}</a></li>
              <li><Mail size={16} /> <a href={`mailto:${business.email}`}>{business.email}</a></li>
            </ul>
          </div>
        </section>
      </main>
      <Whatsappbutton />
    </div>
  )
}