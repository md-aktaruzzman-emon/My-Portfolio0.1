import { motion } from 'framer-motion'
import { Compass, Sparkles, ArrowRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import SectionShell from '../components/SectionShell'
import { site } from '../data/site'
import { TRANSITION_EASE, DURATION } from '../utils/motion'
import SpotlightCard from '../components/SpotlightCard'

const statusStyles = {
  'Active Practice': 'border-accent/35 bg-accent/10 text-accent',
  Exploring: 'border-secondary/30 bg-secondary/10 text-secondary',
  'Building Foundations': 'border-success/35 bg-success/10 text-success',
  'In Progress': 'border-accent/25 bg-accent/8 text-accent/80',
}

export default function Learning() {
  const { learning } = site

  return (
    <SectionShell id="learning" className="py-16 sm:py-20 md:py-24">
      <SectionHeading
        label="Growth & Curiosity"
        title="Currently Learning & Exploring"
        description="A transparent look at the technologies, mathematical concepts, and engineering domains I am actively studying beyond my current core skillset."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {learning.map((item, index) => {
          const badgeClass = statusStyles[item.status] ?? 'border-border bg-surface-hover text-muted'
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: DURATION.section, delay: index * 0.08, ease: TRANSITION_EASE }}
              whileHover={{ y: -3 }}
              className="h-full"
            >
              <SpotlightCard className="h-full rounded-2xl">
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-lg shadow-black/10 transition-all duration-300 hover:border-accent/35 hover:shadow-accent/5 cursor-default">
                  <div>
                    {/* Header: icon & status badge */}
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                          <Compass className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                        </div>
                        <span className="font-mono text-[11px] text-muted">Focus Area</span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${badgeClass}`}
                      >
                        <Sparkles className="h-2.5 w-2.5" />
                        <span>{item.status}</span>
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-bold leading-snug text-text transition-colors duration-200 group-hover:text-accent">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-2.5 text-[13px] leading-relaxed text-secondary">
                      {item.description}
                    </p>
                  </div>

                  {/* Topics tag list */}
                  <div className="mt-5 border-t border-border/60 pt-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {item.topics.map((topic) => (
                        <span
                          key={topic}
                          className="inline-flex items-center gap-1 rounded-md border border-border bg-bg/80 px-2 py-0.5 font-mono text-[11px] text-muted transition-colors group-hover:border-accent/25 group-hover:text-secondary"
                        >
                          <ArrowRight className="h-2.5 w-2.5 text-accent/60" />
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          )
        })}
      </div>
    </SectionShell>
  )
}
