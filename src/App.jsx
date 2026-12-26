import { FurnizorLimba } from './limba.jsx'
import { texte } from './data/content.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Statistici from './components/Statistici.jsx'
import Servicii from './components/Servicii.jsx'
import Pasi from './components/Pasi.jsx'
import Experienta from './components/Experienta.jsx'
import Despre from './components/Despre.jsx'
import Intrebari from './components/Intrebari.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import BaraContact from './components/BaraContact.jsx'
import ScrollTop from './components/ScrollTop.jsx'

export default function App({ limba }) {
  return (
    <FurnizorLimba value={limba}>
      <a className="sari-la-continut" href="#continut">
        {texte[limba].ui.sariLaContinut}
      </a>
      <Header />
      <main id="continut">
        <Hero />
        <Statistici />
        <Servicii />
        <Pasi />
        <Experienta />
        <Despre />
        <Intrebari />
        <Contact />
      </main>
      <Footer />
      <BaraContact />
      <ScrollTop />
    </FurnizorLimba>
  )
}
