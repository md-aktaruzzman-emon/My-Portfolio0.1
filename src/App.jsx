import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import About from './sections/About'
import Contact from './sections/Contact'
import Education from './sections/Education'
import Hobbies from './sections/Hobbies'
import Learning from './sections/Learning'
import Exploring from './sections/Exploring'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Skills from './sections/Skills'

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-bg text-text selection:bg-accent/25 selection:text-text">
      {/* Scroll Progress Bar at the very top */}
      <ScrollProgress />

      {/* Premium ambient micro-vignette background */}
      <div className="pointer-events-none fixed inset-0 bg-ambient-pattern opacity-100" aria-hidden />

      {/* Atmospheric ambient glow */}
      <div className="pointer-events-none fixed inset-0 bg-radial-glow" aria-hidden />

      {/* Top soft breathing glow */}
      <div
        className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 h-[450px] w-[800px] rounded-full bg-accent/5 blur-[140px] animate-subtle-glow"
        aria-hidden
      />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Hobbies />
        <Projects />
        <Learning />
        <Education />
        <Exploring />
        <Contact />
      </main>

      <Footer />

      {/* Floating Back to Top button */}
      <BackToTop />
    </div>
  )
}

export default App
