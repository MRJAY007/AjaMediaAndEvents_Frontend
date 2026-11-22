import { useEffect, useRef, useState } from 'react'
import { menuCollections } from '../../data/foodMenu'
import CollectionCard from './CollectionCard'

export default function MenuCollections() {
  const gridRef = useRef(null)
  const [visible, setVisible] = useState(false)

  // Reveal the cards once, when the grid scrolls into view
  useEffect(() => {
    const el = gridRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
    }, { threshold: 0.08 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="collections" id="food-collections" aria-labelledby="collections-title">
      <div className="food-head">
        <h2 id="collections-title">Menus for every <em>occasion</em></h2>
        <span className="food-orn" aria-hidden="true" />
        <p>Start with a ready menu and we will adjust it to your guests, taste and budget.</p>
      </div>
      <div ref={gridRef} className={`collections__grid ${visible ? 'is-visible' : ''}`}>
        {menuCollections.map((collection, i) => (
          <CollectionCard key={collection.id} collection={collection} index={i} />
        ))}
      </div>
    </section>
  )
}