import { motion } from 'framer-motion'
import { Binary, Terminal, BookOpen, Network, Heart } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import SectionShell from '../components/SectionShell'
import { site } from '../data/site'
import { TRANSITION_EASE, DURATION } from '../utils/motion'
import SpotlightCard from '../components/SpotlightCard'

const iconMap = {
  Binary,
  Terminal,
  BookOpen,
  Network,
}

export default function Hobbies() {
  const { hobbies } = site

  return (
    <SectionShell id="hobbies" className="py-16 sm:py-20 md:py-24">
      <SectionHeading
        label="Interests & Curiosity"
        title="What Drives My Exploration"
        description="Engineering is more than coursework — here are the technical interests and problem-solving pursuits I enjoy exploring in my personal time."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {hobbies.map((item, index) => {
          const Icon = iconMap[item.icon] || Heart
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: DURATION.section, delay: index * 0.08, ease: TRANSITION_EASE }}
              whileHover={{ y: -4 }}
              className="h-full"
            >
              <SpotlightCard className="h-full rounded-2xl">
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-lg shadow-black/10 transition-all duration-300 hover:border-accent/35 hover:shadow-accent/5 cursor-default">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-bg text-accent shadow-sm transition-all duration-200 group-hover:border-accent/40 group-hover:bg-accent/15 group-hover:scale-105">
                        <Icon className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" aria-hidden />
                      </div>
                      <span className="rounded-full border border-border/80 bg-surface-hover px-2.5 py-0.5 font-mono text-[10px] text-muted transition-colors group-hover:border-accent/30 group-hover:text-accent">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mb-2 text-sm font-bold text-text transition-colors duration-200 group-hover:text-accent">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-secondary">{item.description}</p>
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
