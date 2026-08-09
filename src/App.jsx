import Footer from './components/Footer'
import Navbar from './components/Navbar'
import About from './sections/About'
import Contact from './sections/Contact'
import Education from './sections/Education'
import Goals from './sections/Goals'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Skills from './sections/Skills'

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-bg text-text selection:bg-accent/25 selection:text-text">
      {/* Subtle grid pattern */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-100" aria-hidden />
      {/* Radial glow at the top-center */}
      <div
        className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 h-[500px] w-[900px] rounded-full bg-accent/6 blur-[120px]"
        aria-hidden
      />

      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Goals />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
