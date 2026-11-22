import { Phone, MessageCircle, Mail, MapPin, Clock, Camera, ArrowDown, ArrowUpRight } from 'lucide-react'
import Navbar from '../components/Navbar'
import Enquiry from '../components/Enquiry/Enquiry'
import Whatsappbutton from '../components/Whatsappbutton/Whatsappbutton'
import { business, whatsappLink } from '../data/Business'
import { scrollToElement } from '../components/Decorations/scrollToElement'
import './ContactUs.css'

const quickLinks = [
  { icon: Phone, title: 'Call us', value: business.phone, href: `tel:${business.phone.replace(/\s/g, '')}` },
  { icon: MessageCircle, title: 'WhatsApp', value: 'Chat with us now', href: whatsappLink(), external: true },
  { icon: Mail, title: 'Email us', value: business.email, href: `mailto:${business.email}` },
]

const toShare = ['The occasion', 'Date', 'Number of guests', 'Location', 'Theme or menu ideas', 'Budget, if you have one']

const nextSteps = [
  { title: 'You send the details', text: 'Fill in the short form below. It takes about a minute.' },
  { title: 'We get in touch', text: `We call or message you, usually within ${business.replyTime}.` },
  { title: 'You get a plan and quote', text: 'Ideas for decor, food and venue, with a price made for your event.' },
]

const faqs = [
  { q: 'Do I need to know my exact guest count?', a: 'No. A rough number is enough to start, and we can adjust the plan as your list becomes clear.' },
  { q: 'Can I enquire for only decor or only food?', a: 'Yes. Ask for one service or the whole event, and tell us what you need in the form.' },
  { q: 'Is the first consultation free?', a: 'Yes. Talking to us and getting ideas comes with no obligation.' },
  { q: 'What if I am not sure about my date yet?', a: 'Send us the dates you are considering. We will help you choose one that works.' },
]

const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`

export default function ContactUs() {
  const goToForm = e => {
    e.preventDefault()
    scrollToElement(document.getElementById('enquiry'))
  }

  return (
    <div className="contact-page">
      <Navbar />
      <main>
        {/* Welcome */}
        <section className="contact-hero" aria-labelledby="contact-title">
          <p className="contact-tag">Contact AJA Media &amp; Events</p>
          <h1 id="contact-title">Tell us about your <em>celebration.</em></h1>
          <p className="contact-hero__text">
            A few details are all we need to begin. Share your occasion and ideas, and we will come back with a plan and a quote.
          </p>
          <a className="contact-btn contact-btn--solid" href="#enquiry" onClick={goToForm}>
            Send us the details <ArrowDown size={18} />
          </a>

          <div className="contact-share">
            <p>Helpful to share</p>
            <ul>{toShare.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </section>

        {/* Quick ways to reach us */}
        <section className="contact-quick" aria-label="Ways to reach us">
          {quickLinks.map(({ icon: Icon, title, value, href, external }) => (
            <a key={title} className="contact-card" href={href}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
              <span className="contact-card__icon"><Icon size={24} /></span>
              <h2>{title}</h2>
              <span className="contact-card__value">{value}</span>
            </a>
          ))}
        </section>

        {/* Existing enquiry form from the homepage */}
        <Enquiry />

        {/* What happens next */}
        <section className="contact-section" aria-labelledby="next-title">
          <h2 id="next-title" className="contact-heading">What happens <em>next</em></h2>
          <span className="contact-orn" aria-hidden="true" />
          <ol className="contact-steps">
            {nextSteps.map(s => (
              <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>
            ))}
          </ol>
        </section>

        {/* Visit us */}
        <section className="contact-visit" aria-labelledby="visit-title">
          <div className="contact-photo">
            <Camera size={44} strokeWidth={1.2} aria-hidden="true" />
            {/* Add your photo at public/images/contact/office.jpg */}
            <img src="/images/contact/office.jpg" alt="The AJA Media & Events office" loading="lazy" decoding="async"
              onError={e => { e.currentTarget.style.display = 'none' }} />
          </div>
          <div className="contact-visit__info">
            <h2 id="visit-title" className="contact-heading contact-heading--left">Visit our <em>office</em></h2>
            <ul>
              <li><MapPin size={20} /> <span>{business.address}</span></li>
              <li><Clock size={20} /> <span>{business.hours}</span></li>
            </ul>
            <a className="contact-btn contact-btn--ghost" href={mapsLink} target="_blank" rel="noreferrer">
              Get directions <ArrowUpRight size={18} />
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section className="contact-section contact-section--tint" aria-labelledby="faq-title">
          <h2 id="faq-title" className="contact-heading">Quick <em>questions</em></h2>
          <span className="contact-orn" aria-hidden="true" />
          <div className="contact-faq">
            {faqs.map(f => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Whatsappbutton />
    </div>
  )
}