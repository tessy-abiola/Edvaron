import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Packages from './components/Packages'
import Flexible from './components/Flexible'
import Why from './components/Why'
import Founder from './components/Founder'
import Consultation from './components/Consultation'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Packages />
        <Flexible />
        <Why />
        <Founder />
        <Consultation />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
