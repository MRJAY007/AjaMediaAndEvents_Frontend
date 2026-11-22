import { ArrowUpRight } from 'lucide-react'
import { whatsappLink } from '../../data/Business'

export default function ThemeCard({ theme, occasionTitle, tint, index }) {
  const message = `Hi AJA, I am interested in the "${theme.name}" for my ${occasionTitle}. Could you share more details?`

  return (
    <article className="theme-card" style={{ '--i': index, '--tint': tint }}>
      <div className="theme-card__media">
        <img
          src={theme.img}
          alt={`${theme.name} setup`}
          loading="lazy"
          decoding="async"
          onError={e => { e.currentTarget.style.display = 'none' }}
        />
      </div>
      <div className="theme-card__body">
        <h3>{theme.name}</h3>
        <p>{theme.text}</p>
        <a className="theme-card__cta" href={whatsappLink(message)} target="_blank" rel="noreferrer">
          Enquire about this theme <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  )
}