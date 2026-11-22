import { useState } from 'react'
import Navbar from '../components/Navbar'
import Occasions from '../components/Occasions/Occasions'
import Whatsappbutton from '../components/Whatsappbutton/Whatsappbutton'
import DecorationHero from '../components/Decorations/DecorationHero'
import DecorationThemes from '../components/Decorations/DecorationThemes'
import DecorationCTA from '../components/Decorations/DecorationCTA'
import { occasions } from '../data/Occasions'
import './Decorations.css'

export default function Decorations() {
  const [selectedId, setSelectedId] = useState(null)
  const selectedOccasion = occasions.find(o => o.id === selectedId) || null

  return (
    <div className="decorations">
      <Navbar alwaysSolid />
      <main>
        <DecorationHero />
        <Occasions
          selectedId={selectedId}
          onSelect={setSelectedId}
          subtitle="Pick your occasion and we will show the decoration themes made for it."
        />
        <DecorationThemes occasion={selectedOccasion} />
        <DecorationCTA />
      </main>
      <Whatsappbutton />
    </div>
  )
}