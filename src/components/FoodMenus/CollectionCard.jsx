import { ArrowUpRight } from 'lucide-react'
import { whatsappLink } from '../../data/Business'

export default function CollectionCard({ collection, index }) {
  const message = `Hi AJA, I would like to know more about the ${collection.title} for my event.`

  return (
    <article className="coll-card" style={{ '--i': index, '--tint': collection.tint }}>
      <div className="coll-card__media">
        <img
          src={collection.img}
          alt={`${collection.title} dishes`}
          loading="lazy"
          decoding="async"
          onError={e => { e.currentTarget.style.display = 'none' }}
        />
      </div>
      <div className="coll-card__body">
        <h3>{collection.title}</h3>
        <p className="coll-card__tagline">{collection.tagline}</p>
        <p className="coll-card__meta">{collection.service} · {collection.diet}</p>
        <ul className="coll-card__dishes">
          {collection.dishes.map(dish => <li key={dish}>{dish}</li>)}
        </ul>
        <a className="coll-card__cta" href={whatsappLink(message)} target="_blank" rel="noreferrer">
          Ask about this menu <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  )
}