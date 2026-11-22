import Navbar from '../components/Navbar'
import Whatsappbutton from '../components/Whatsappbutton/Whatsappbutton'
import FoodHero from '../components/FoodMenus/FoodHero'
import MenuCollections from '../components/FoodMenus/MenuCollections'
import MenuBrowser from '../components/FoodMenus/MenuBrowser'
import FoodCTA from '../components/FoodMenus/FoodCTA'
import './FoodMenus.css'

export default function FoodMenus() {
  return (
    <div className="food-page">
      <Navbar />
      <main>
        <FoodHero />
        <MenuCollections />
        <MenuBrowser />
        <FoodCTA />
      </main>
      <Whatsappbutton />
    </div>
  )
}