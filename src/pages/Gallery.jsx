
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Camera,
  ArrowDown,
  X,
  ChevronLeft,
  ChevronRight,
  MessageCircle
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Whatsappbutton from '../components/Whatsappbutton/Whatsappbutton'
import { whatsappLink } from '../data/Business'
import { scrollToElement } from '../components/Decorations/scrollToElement'
import { galleryCategories } from '../data/galleryData'

import './Gallery.css'

const hideBrokenImage = e => {
  e.currentTarget.style.display = 'none'
}

export default function Gallery() {
  const [category, setCategory] = useState('all')
  const [active, setActive] = useState(null)

  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const dialogRef = useRef(null)

  // Fetch gallery images from Spring Boot backend
  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL || ''}/api/gallery`)

        if (!response.ok) {
          throw new Error('Unable to load gallery images')
        }

        const data = await response.json()

        setImages(
          data.map(image => ({
            id: image.id,
            title: image.title,
            category: image.category,
            src: image.imageUrl
          }))
        )
      } catch (err) {
        setError(
          err.message || 'Something went wrong while loading the gallery'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchGallery()
  }, [])

  // Show only categories that have photos
  const categories = useMemo(
    () =>
      galleryCategories.filter(c =>
        images.some(p => p.category === c.id)
      ),
    [images]
  )

  // Filter photos by selected category
  const photos =
    category === 'all'
      ? images
      : images.filter(p => p.category === category)

  const current = active !== null ? photos[active] : null

  const currentLabel =
    current &&
    galleryCategories.find(c => c.id === current.category)?.label

  // Open or close the native dialog
  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    if (active !== null && !dialog.open) {
      dialog.showModal()
    }

    if (active === null && dialog.open) {
      dialog.close()
    }
  }, [active])

  // Navigate between photos
  const step = direction => {
    setActive(i => (i + direction + photos.length) % photos.length)
  }

  const onKeyDown = e => {
    if (e.key === 'ArrowRight' && photos.length > 1) step(1)
    if (e.key === 'ArrowLeft' && photos.length > 1) step(-1)
  }

  return (
    <div className="gallery-page">
      <Navbar />

      <main>
        <section className="gallery-hero" aria-labelledby="gallery-title">
          <p className="gallery-tag">Gallery</p>

          <h1 id="gallery-title">
            Our celebrations, <em>in pictures.</em>
          </h1>

          <p className="gallery-hero__text">
            Decor, food and special moments from our events. We add new photos
            after every celebration, so come back often.
          </p>

          <a
            className="gallery-btn gallery-btn--solid"
            href="#gallery"
            onClick={e => {
              e.preventDefault()
              scrollToElement(document.getElementById('gallery'))
            }}
          >
            Browse the gallery <ArrowDown size={18} />
          </a>
        </section>

        <section
          className="gallery"
          id="gallery"
          aria-label="Photo gallery"
        >
          <div
            className="gallery__filters"
            role="group"
            aria-label="Filter photos by occasion"
          >
            {[{ id: 'all', label: 'All' }, ...categories].map(c => (
              <button
                key={c.id}
                type="button"
                className="gallery-chip"
                aria-pressed={c.id === category}
                onClick={() => {
                  setCategory(c.id)
                  setActive(null)
                }}
              >
                {c.label}
              </button>
            ))}
          </div>

          {loading ? (
            <p className="gallery__count">Loading gallery...</p>
          ) : error ? (
            <p className="gallery__count">{error}</p>
          ) : (
            <>
              <p className="gallery__count" aria-live="polite">
                {photos.length} {photos.length === 1 ? 'photo' : 'photos'}
              </p>

              {photos.length > 0 ? (
                <ul className="gallery__grid" key={category}>
                  {photos.map((p, i) => (
                    <li
                      key={p.id}
                      className="gal-item"
                      style={{ '--i': i }}
                    >
                      <button
                        type="button"
                        className="gal-tile"
                        onClick={() => setActive(i)}
                        aria-label={`Open photo: ${p.title}`}
                      >
                        <span className="gal-tile__photo">
                          <Camera
                            size={34}
                            strokeWidth={1.2}
                            aria-hidden="true"
                          />

                          <img
                            src={p.src}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            onError={hideBrokenImage}
                          />
                        </span>

                        <span className="gal-tile__cap">
                          {p.title}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="gallery__count">
                  No photos available in this category.
                </p>
              )}
            </>
          )}
        </section>

        <section
          className="gallery-cta"
          aria-labelledby="gallery-cta-title"
        >
          <div className="gallery-cta__panel">
            <h2 id="gallery-cta-title">
              Your celebration could be <em>next</em>
            </h2>

            <p>
              Tell us about your event and we will help you create a day worth
              photographing.
            </p>

            <div className="gallery-cta__actions">
              <Link
                className="gallery-btn gallery-btn--gold"
                to="/#enquiry"
              >
                Plan my event
              </Link>

              <a
                className="gallery-btn gallery-btn--light"
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} /> WhatsApp us
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Full-size photo viewer */}
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Photo viewer"
        onClose={() => setActive(null)}
        onKeyDown={onKeyDown}
        onClick={e => {
          if (e.target === e.currentTarget) setActive(null)
        }}
      >
        {current && (
          <figure className="lightbox__figure">
            <div className="lightbox__stage">
              <div className="lightbox__photo">
                <Camera
                  size={48}
                  strokeWidth={1.2}
                  aria-hidden="true"
                />

                <img
                  key={current.src}
                  src={current.src}
                  alt={current.title}
                  onError={hideBrokenImage}
                />
              </div>

              <button
                type="button"
                className="lightbox__btn lightbox__btn--close"
                onClick={() => setActive(null)}
                aria-label="Close photo"
              >
                <X size={22} />
              </button>

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox__btn lightbox__btn--prev"
                    onClick={() => step(-1)}
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={24} />
                  </button>

                  <button
                    type="button"
                    className="lightbox__btn lightbox__btn--next"
                    onClick={() => step(1)}
                    aria-label="Next photo"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>

            <figcaption>
              <strong>{current.title}</strong>
              <span>
                {currentLabel} · {active + 1} of {photos.length}
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>

      <Whatsappbutton />
    </div>
  )
}
