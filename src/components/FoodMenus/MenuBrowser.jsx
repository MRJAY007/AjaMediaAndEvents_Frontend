import { useState } from 'react'
import { menuCategories } from '../../data/foodMenu'

const dietFilters = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg' },
  { id: 'non', label: 'Non-veg' },
]

function VegMark({ veg }) {
  return (
    <span
      className={`veg-mark ${veg ? 'veg-mark--veg' : 'veg-mark--non'}`}
      role="img"
      aria-label={veg ? 'Vegetarian' : 'Non-vegetarian'}
    />
  )
}

export default function MenuBrowser() {
  const [categoryId, setCategoryId] = useState(menuCategories[0].id)
  const [diet, setDiet] = useState('all')

  const category = menuCategories.find(c => c.id === categoryId)
  const items = category.items.filter(item =>
    diet === 'all' ? true : diet === 'veg' ? item.veg : !item.veg
  )

  return (
    <section className="browser" id="menu-browser" aria-labelledby="browser-title">
      <div className="food-head">
        <h2 id="browser-title">Browse the <em>menu</em></h2>
        <span className="food-orn" aria-hidden="true" />
        <p>Choose a course, then filter by veg or non-veg.</p>
      </div>

      <div className="browser__controls">
        <div className="browser__row" role="group" aria-label="Menu course">
          {menuCategories.map(c => (
            <button key={c.id} type="button" className="chip"
              aria-pressed={c.id === categoryId} onClick={() => setCategoryId(c.id)}>
              {c.title}
            </button>
          ))}
        </div>
        <div className="browser__row" role="group" aria-label="Diet filter">
          {dietFilters.map(f => (
            <button key={f.id} type="button" className="chip chip--small"
              aria-pressed={f.id === diet} onClick={() => setDiet(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="menu-card">
        {/* key remounts the body so it fades in for each course */}
        <div className="menu-card__body" key={categoryId} aria-live="polite">
          <h3>{category.title}</h3>
          <p className="menu-card__blurb">{category.blurb}</p>
          <span className="food-orn" aria-hidden="true" />

          {items.length > 0 ? (
            <ul className="menu-card__list">
              {items.map(item => (
                <li key={item.name} className="menu-item">
                  <span className="menu-item__name"><VegMark veg={item.veg} /> {item.name}</span>
                  <span className="menu-item__note">{item.note}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="menu-card__empty">
              No {diet === 'veg' ? 'vegetarian' : 'non-vegetarian'} dishes in this course. Try “All”.
            </p>
          )}
        </div>
      </div>
      <p className="browser__note">Dishes shown are a sample. We finalise the menu and price per plate once we know your event.</p>
    </section>
  )
}