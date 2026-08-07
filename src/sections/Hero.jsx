import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import DeveloperIdentityCard from '../components/DeveloperIdentityCard'
import Button from '../components/Button'
import SectionShell from '../components/SectionShell'
import { site } from '../data/site'

export default function Hero() {
  return (
    <SectionShell id="home" className="pt-16 md:pt-20">
      <div className="flex flex-col-reverse items-center gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-1 text-center lg:text-left"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-accent-secondary">
            {site.brand} · Portfolio
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-text sm:text-5xl lg:text-6xl">
            {site.name}
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-secondary lg:mx-0">
            {site.heroTagline}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Button href="#projects">View Projects</Button>
            <Button href="#contact" variant="secondary">
              Contact Me
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted lg:max-w-md">
            Quick facts on the right — role, university, stack, and current focus.
          </p>
        </motion.div>

        <div className="relative flex w-full justify-center lg:w-auto lg:justify-end">
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl bg-accent/10 blur-3xl"
            aria-hidden
          />
          <DeveloperIdentityCard />
        </div>
      </div>

      <a
        href="#about"
        className="mt-16 flex justify-center text-muted transition-colors hover:text-accent-secondary"
        aria-label="Scroll to about"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </a>
    </SectionShell>
  )
}
