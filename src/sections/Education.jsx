import { motion } from 'framer-motion'
import { BookOpen, GraduationCap, Calendar, MapPin, CheckCircle2, Lightbulb } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import SectionShell from '../components/SectionShell'
import { site } from '../data/site'
import { TRANSITION_EASE, DURATION } from '../utils/motion'

export default function Education() {
  const { education } = site

  return (
    <SectionShell id="education">
      <SectionHeading
        label="Academic History"
        title="Education & Degree"
        description="Formal computer science studies, core engineering coursework, and academic research focus at the University of Asia Pacific."
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: DURATION.section, ease: TRANSITION_EASE }}
        className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/20 transition-all duration-300 hover:border-accent/35"
      >
        {/* Accent top bar */}
        <div className="h-0.5 w-full bg-gradient-to-r from-accent/70 via-accent to-accent/30" />

        <div className="p-5 sm:p-6 md:p-10">
          <div className="flex flex-col gap-5 sm:gap-6 md:flex-row md:items-start md:gap-8">
            {/* Icon badge */}
            <motion.div
              whileHover={{ scale: 1.05, rotate: 3 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent shadow-inner shadow-accent/5 cursor-default"
            >
              <GraduationCap className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden />
            </motion.div>

            <div className="flex-1">
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 sm:gap-4 border-b border-border pb-5 sm:pb-6">
                <div>
                  <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-accent">
                    {education.shortName} · Computer Science
                  </span>
                  <h3 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-text">
                    {education.university}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-secondary">{education.degree}</p>
                </div>

                <div className="flex flex-col items-start gap-2 sm:gap-2.5 md:items-end">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] sm:text-[12px] text-muted">
                    <Calendar className="h-3.5 w-3.5 text-accent" />
                    <span>{education.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] sm:text-[12px] text-muted">
                    <MapPin className="h-3.5 w-3.5 text-accent" />
                    <span>{education.location}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-2.5 sm:px-3 py-0.5 sm:py-1 font-mono text-[10px] sm:text-[11px] font-semibold text-success">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
                    </span>
                    {education.status}
                  </span>
                </div>
              </div>

              {/* Content grid */}
              <div className="mt-6 sm:mt-8 grid gap-4 sm:gap-6 sm:grid-cols-2">
                {/* Coursework */}
                <motion.div
                  whileHover={{ y: -2 }}
                  className="rounded-xl border border-border/80 bg-bg/60 p-4 sm:p-5 transition-colors hover:border-accent/30"
                >
                  <div className="mb-3.5 sm:mb-4 flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-accent" aria-hidden />
                    <span className="text-xs sm:text-sm font-semibold text-text">Key Coursework</span>
                  </div>
                  <ul className="space-y-2 sm:space-y-2.5">
                    {education.coursework.map((course, i) => (
                      <motion.li
                        key={course}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + i * 0.04, duration: 0.3 }}
                        className="group/item flex items-center gap-2.5 font-mono text-[11px] sm:text-[12px] text-secondary transition-colors hover:text-text"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent transition-transform duration-200 group-hover/item:scale-115" />
                        <span>{course}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                {/* Interest areas */}
                <motion.div
                  whileHover={{ y: -2 }}
                  className="rounded-xl border border-border/80 bg-bg/60 p-4 sm:p-5 transition-colors hover:border-accent/30"
                >
                  <div className="mb-3.5 sm:mb-4 flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-accent" aria-hidden />
                    <span className="text-xs sm:text-sm font-semibold text-text">Academic Interests</span>
                  </div>
                  <ul className="space-y-2 sm:space-y-2.5">
                    {education.interests.map((interest, i) => (
                      <motion.li
                        key={interest}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 + i * 0.04, duration: 0.3 }}
                        className="group/item flex items-start gap-2.5 font-mono text-[11px] sm:text-[12px] text-secondary transition-colors hover:text-text"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent transition-transform duration-200 group-hover/item:scale-125" />
                        <span>{interest}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionShell>
  )
}
