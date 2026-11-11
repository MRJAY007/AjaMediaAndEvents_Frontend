import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../../data/Business'
import './Whatsappbutton.css'

export default function WhatsAppButton() {
  return (
    <a className="wa-float" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Chat with AJA on WhatsApp">
      <span className="wa-float__label">Chat with us</span>
      <span className="wa-float__icon"><MessageCircle size={28} /></span>
    </a>
  )
}