import { motion } from 'framer-motion'
import { BookOpen, GraduationCap, Calendar, MapPin, CheckCircle2, Lightbulb } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import SectionShell from '../components/SectionShell'
import { site } from '../data/site'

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
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/20"
      >
        {/* Accent top bar */}
        <div className="h-0.5 w-full bg-gradient-to-r from-accent/70 via-accent to-accent/30" />

        <div className="p-6 md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-8">
            {/* Icon badge */}
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent shadow-inner shadow-accent/5">
              <GraduationCap className="h-8 w-8" aria-hidden />
            </div>

            <div className="flex-1">
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                    {education.shortName} · Computer Science
                  </span>
                  <h3 className="mt-1 text-2xl font-bold tracking-tight text-text">
                    {education.university}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-secondary">{education.degree}</p>
                </div>

                <div className="flex flex-col items-start gap-2.5 md:items-end">
                  <div className="flex items-center gap-1.5 font-mono text-[12px] text-muted">
                    <Calendar className="h-3.5 w-3.5 text-accent" />
                    <span>{education.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[12px] text-muted">
                    <MapPin className="h-3.5 w-3.5 text-accent" />
                    <span>{education.location}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-3 py-1 font-mono text-[11px] font-semibold text-success">
                    <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                    {education.status}
                  </span>
                </div>
              </div>

              {/* Content grid */}
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {/* Coursework */}
                <div className="rounded-xl border border-border/80 bg-bg/60 p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-accent" aria-hidden />
                    <span className="text-sm font-semibold text-text">Key Coursework</span>
                  </div>
                  <ul className="space-y-2.5">
                    {education.coursework.map((course) => (
                      <li key={course} className="flex items-center gap-2.5 font-mono text-[12px] text-secondary">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent" />
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Interest areas */}
                <div className="rounded-xl border border-border/80 bg-bg/60 p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-accent" aria-hidden />
                    <span className="text-sm font-semibold text-text">Academic Interests</span>
                  </div>
                  <ul className="space-y-2.5">
                    {education.interests.map((interest) => (
                      <li key={interest} className="flex items-start gap-2.5 font-mono text-[12px] text-secondary">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {interest}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionShell>
  )
}
