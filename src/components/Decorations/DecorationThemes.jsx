import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { decorationThemes } from "./decorationThemesData";
import { scrollToElement } from './scrollToElement'

import ThemeCard from './ThemeCard'

export default function DecorationThemes({ occasion }) {
  const sectionRef = useRef(null)
  const occasionId = occasion ? occasion.id : null
  const data = occasionId ? decorationThemes[occasionId] : null
  
  // Bring the themes into view whenever a different occasion is picked
  useEffect(() => {
    if (occasionId) scrollToElement(sectionRef.current)
  }, [occasionId])

  return (
    <section ref={sectionRef} id="decoration-themes" className="themes" aria-labelledby="themes-heading">
      <div className="themes__head" aria-live="polite">
        {!occasion && (
          <>
            <h2 id="themes-heading">Choose an <em>occasion</em> to see its themes</h2>
            <p className="themes__intro">Select any card above and the matching decoration themes will appear here.</p>
          </>
        )}

        {occasion && (
          <>
            <p className="themes__selected">
              <span>Selected occasion</span> {occasion.title}
            </p>
            <h2 id="themes-heading">
              {data ? data.heading : occasion.title} <em>Decoration Themes</em>
            </h2>
            <p className="themes__intro">
              {data ? data.intro : 'We are adding themes for this occasion. Tell us your idea and we will design it for you.'}
            </p>
          </>
        )}
      </div>

      {occasion && data && (
        // key remounts the grid so the cards animate again for each occasion
        <div className="themes__grid" key={occasion.id}>
          {data.themes.map((theme, i) => (
            <ThemeCard key={theme.id} theme={theme} occasionTitle={occasion.title} tint={occasion.tint} index={i} />
          ))}
        </div>
      )}

      {occasion && !data && (
        <p className="themes__empty">
          <Link className="dec-btn dec-btn--solid" to="/#enquiry">Enquire Now</Link>
        </p>
      )}
    </section>
  )
}