import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Journey from './components/sections/Journey'
import Projects from './components/sections/Projects'
import Approach from './components/sections/Approach'
import Vision from './components/sections/Vision'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Journey />
        <Projects />
        <Approach />
        <Vision />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
