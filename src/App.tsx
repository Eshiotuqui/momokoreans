import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import MenuSection from './components/MenuSection'
import Highlights from './components/Highlights'
import Location from './components/Location'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-darker">
      <Navbar />
      <Hero />
      <About />
      <MenuSection />
      <Highlights />
      <Location />
      <Footer />
    </div>
  )
}
