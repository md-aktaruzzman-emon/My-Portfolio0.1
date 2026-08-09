import { motion } from 'framer-motion'
import { Code2, Shield, Terminal, Target, GraduationCap, Calendar } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import SectionShell from '../components/SectionShell'
import { site } from '../data/site'

const iconMap = { Code2, Shield, Terminal, Target }

const fadeUpChild = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.48, delay, ease: [0.21, 0.47, 0.32, 0.98] },
})

export default function About() {
  const { about, education } = site

  return (
    <SectionShell id="about">
      <SectionHeading
        label="About Me"
        title={about.title}
        description={about.description}
      />

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left – Academic card */}
        <motion.div
          {...fadeUpChild(0)}
          className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-xl shadow-black/20 md:p-8 lg:col-span-5"
        >
          <div className="space-y-5">
            {/* University header */}
            <div className="flex items-start gap-3.5 border-b border-border pb-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent shadow-sm">
                <GraduationCap className="h-5.5 w-5.5" aria-hidden />
              </div>
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-accent mb-1">
                  Academic Background
                </p>
                <h3 className="text-sm font-bold text-text leading-snug">{education.university}</h3>
                <p className="mt-0.5 text-xs text-secondary font-mono">{education.degree}</p>
              </div>
            </div>

            {/* Paragraph */}
            <p className="text-sm leading-relaxed text-secondary">{about.paragraph}</p>
          </div>

          {/* Status card */}
          <div className="mt-6 space-y-2 rounded-xl border border-border bg-bg/70 p-4 font-mono text-[12px]">
            <div className="flex items-center justify-between text-muted">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-accent/70" />
                Started CSE:
              </span>
              <span className="text-text font-semibold">2024</span>
            </div>
            <div className="flex items-center justify-between text-muted">
              <span>Current semester:</span>
              <span className="text-accent font-medium">3rd Year · 1st Sem</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Status:</span>
              <span className="flex items-center gap-1.5 text-success font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                {education.status}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right – 4 Value cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {about.highlights.map((item, index) => {
            const Icon = iconMap[item.icon] || Code2
            return (
              <motion.div
                key={item.title}
                {...fadeUpChild(0.08 + index * 0.09)}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group flex flex-col rounded-2xl border border-border bg-surface p-5 shadow-lg shadow-black/10 transition-all hover:border-accent/35 hover:shadow-accent/5 cursor-default"
              >
                <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-bg text-accent transition-all group-hover:border-accent/40 group-hover:bg-accent/10">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mb-1.5 text-sm font-bold text-text group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-secondary flex-1">{item.text}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionShell>
  )
}
