import { motion } from 'framer-motion'
import { Brain, ShieldCheck, Sparkles, Lock, Compass } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import SectionShell from '../components/SectionShell'
import SpotlightCard from '../components/SpotlightCard'
import { site } from '../data/site'
import { TRANSITION_EASE, DURATION } from '../utils/motion'

const iconMap = {
  Brain,
  ShieldCheck,
  Sparkles,
  Lock,
}

export default function Exploring() {
  const { exploring } = site

  return (
    <SectionShell id="exploring" className="py-16 sm:py-20 md:py-28">
      <SectionHeading
        label={exploring.label}
        title={exploring.title}
        description={exploring.description}
      />

      <div className="mx-auto max-w-5xl">
        {/* 2x2 Grid of Interest Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {exploring.areas.map((area, index) => {
            const Icon = iconMap[area.icon] ?? Compass

            return (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: DURATION.section,
                  delay: index * 0.08,
                  ease: TRANSITION_EASE,
                }}
                className="group h-full"
              >
                <SpotlightCard className="h-full rounded-2xl">
                  <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-7 shadow-lg shadow-black/5 transition-all duration-300 hover:border-accent/40 hover:shadow-accent/5">
                    <div>
                      {/* Card Top Row: Number & Icon */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-xs sm:text-sm font-bold tracking-wider text-muted">
                          {area.number}
                        </span>

                        <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent transition-all duration-300 group-hover:scale-105 group-hover:border-accent/60 group-hover:bg-accent/15 group-hover:shadow-sm group-hover:shadow-accent/20">
                          <Icon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-6" aria-hidden />
                        </div>
                      </div>

                      {/* Area Title */}
                      <h3 className="text-base sm:text-lg font-bold text-text transition-colors duration-200 group-hover:text-accent">
                        {area.title}
                      </h3>

                      {/* Area Description */}
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-secondary">
                        {area.description}
                      </p>
                    </div>

                    {/* Tag Pills */}
                    <div className="mt-5 pt-4 border-t border-border/50 flex flex-wrap gap-1.5">
                      {area.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-border/80 bg-surface-hover/60 px-2.5 py-1 font-mono text-[11px] font-medium text-muted transition-colors group-hover:border-accent/25 group-hover:text-secondary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: DURATION.section, delay: 0.35, ease: TRANSITION_EASE }}
          className="mt-10 sm:mt-12 flex items-center justify-center"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/80 px-4 py-2 text-xs sm:text-sm text-muted shadow-sm backdrop-blur-sm">
            <Compass className="h-4 w-4 text-accent shrink-0 animate-pulse" aria-hidden />
            <span>{exploring.footerNote}</span>
          </div>
        </motion.div>
      </div>
    </SectionShell>
  )
}
