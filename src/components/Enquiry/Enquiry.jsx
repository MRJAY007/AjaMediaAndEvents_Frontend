import { useState, useRef } from 'react'
import { CheckCircle2, MessageCircle, Phone, Mail, MapPin, Clock, Send } from 'lucide-react'
import { occasions } from '../../data/Occasions'
import { business, whatsappLink } from '../../data/Business'
import './Enquiry.css'

const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)
const rules = {
  name: v => (v.trim().length < 2 ? 'Please enter your name' : ''),
  phone: v => (/^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '').replace(/^\+91/, '')) ? '' : 'Enter a valid 10-digit mobile number'),
  occasion: v => (v ? '' : 'Please choose an occasion'),
  guests: v => (+v >= 1 && +v <= 5000 ? '' : 'Enter the number of guests (1 to 5000)'),
  date: v => (!v ? 'Please pick a date' : v < today ? 'The date cannot be in the past' : ''),
  location: v => (v.trim().length < 2 ? 'Please enter the event location' : ''),
}
const empty = { name: '', phone: '', occasion: '', guests: '', date: '', location: '' }
const promises = ['Free consultation, no obligation', `A personal reply within ${business.replyTime}`, 'Decor, venue, food and entertainment, all in one place']

function Field({ label, id, error, children }) {
  return (
    <div className={`enq-field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <span id={`${id}-err`} role="alert" className="enq-field__err">{error}</span>}
    </div>
  )
}

export default function Enquiry() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done | failed
  const form = useRef(null)

  const check = (n, v) => setErrors(e => ({ ...e, [n]: rules[n](v) }))
  const onChange = e => {
    const { name, value } = e.target
    setValues(v => ({ ...v, [name]: value }))
    if (errors[name]) check(name, value)
  }
  const p = n => ({
    id: n, name: n, value: values[n], onChange, onBlur: e => check(n, e.target.value),
    'aria-invalid': errors[n] ? true : undefined, 'aria-describedby': errors[n] ? `${n}-err` : undefined,
  })

 
const onSubmit = async (e) => {
  e.preventDefault()

  const found = Object.fromEntries(
    Object.keys(rules).map(n => [n, rules[n](values[n])])
  )

  setErrors(found)

  const first = Object.keys(found).find(n => found[n])

  if (first) {
    form.current.elements[first].focus()
    return
  }

  setStatus('sending')

  try {
    const response = await fetch(
  `${process.env.REACT_APP_API_URL}/api/enquiries`,
  {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: values.name.trim(),
        phone: values.phone.trim(),
        occasion: values.occasion,
        guests: Number(values.guests),
        date: values.date,
        location: values.location.trim()
      })
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => null)

      throw new Error(
        errorData?.message || 'Unable to submit your enquiry. Please try again.'
      )
    }

    setStatus('done')

  } catch (error) {
    console.error('Enquiry submission error:', error)
    setStatus('failed')
  }
}


  const reset = () => { setValues(empty); setErrors({}); setStatus('idle') }
  const summary = `Hi AJA, I am ${values.name}. I am planning a ${values.occasion} for ${values.guests} guests on ${values.date} in ${values.location}. My number is ${values.phone}.`

  return (
    <section className="enq" id="enquiry">
      <div className="enq__wrap">
        <div className="enq__intro">
          <p className="enq__eyebrow">Let's plan together</p>
          <h2>Tell us about your <em>party</em></h2>
          <p className="enq__lead">Share a few details and we will come back with ideas and a quote made just for your celebration.</p>

          <ul className="enq__promises">
            {promises.map(t => <li key={t}><CheckCircle2 size={20} /> {t}</li>)}
          </ul>

          <a className="enq__wa" href={whatsappLink()} target="_blank" rel="noreferrer">
            <MessageCircle size={20} /> Rather chat on WhatsApp?
          </a>

          <ul className="enq__info">
            <li><Phone size={17} /> <a href={`tel:${business.phone.replace(/\s/g, '')}`}>{business.phone}</a></li>
            <li><Mail size={17} /> <a href={`mailto:${business.email}`}>{business.email}</a></li>
            <li><MapPin size={17} /> {business.address}</li>
            <li><Clock size={17} /> {business.hours}</li>
          </ul>
        </div>

        <div className="enq__card">
          {status === 'done' ? (
            <div className="enq__done" role="status">
              <span className="enq__tick"><CheckCircle2 size={44} /></span>
              <h3>Thank you, {values.name.split(' ')[0]}!</h3>
              <p>We have noted your {values.occasion.toLowerCase()} details and will contact you on {values.phone} soon.</p>
              <a className="enq__btn" href={whatsappLink(summary)} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> Send these details on WhatsApp
              </a>
              <button className="enq__link" onClick={reset}>Plan another event</button>
         
            </div>
          ) : (

            
            <form ref={form} onSubmit={onSubmit} noValidate>
              <h3>Get a quote for your party</h3>
              <div className="enq__grid">
                <Field label="Your name" id="name" error={errors.name}><input type="text" autoComplete="name" {...p('name')} /></Field>
                <Field label="Phone / WhatsApp" id="phone" error={errors.phone}><input type="tel" autoComplete="tel" placeholder="10-digit number" {...p('phone')} /></Field>
                <Field label="Occasion" id="occasion" error={errors.occasion}>
                  <select {...p('occasion')}>
                    <option value="">Choose one</option>
                    {occasions.map(o => <option key={o.id}>{o.title}</option>)}
                    <option>Something else</option>
                  </select>
                </Field>
                <Field label="Number of guests" id="guests" error={errors.guests}><input type="number" min="1" inputMode="numeric" {...p('guests')} /></Field>
                <Field label="Event date" id="date" error={errors.date}><input type="date" min={today} {...p('date')} /></Field>
                <Field label="Event location" id="location" error={errors.location}><input type="text" placeholder="Area or city" {...p('location')} /></Field>
              </div>
              {status === 'failed' && (
  <p className="enq-field__err" role="alert">
    Unable to submit your enquiry. Please try again.
  </p>
)}
              <button className="enq__btn enq__btn--submit" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : <>Get my free quote <Send size={18} /></>}
              </button>
              <small className="enq__note">We only use your details to reply about your event.</small>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}