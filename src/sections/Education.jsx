import { BookOpen, GraduationCap } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import SectionShell from '../components/SectionShell'
import { site } from '../data/site'

export default function Education() {
  const { education } = site

  return (
    <SectionShell id="education">
      <SectionHeading
        label="Education"
        title="Academic background"
        description="Formal studies in computer science and engineering at University of Asia Pacific."
      />

      <div className="rounded-2xl border border-border bg-surface p-8 shadow-lg shadow-black/20 md:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-secondary">
            <GraduationCap className="h-7 w-7" aria-hidden />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-text">{education.university}</h3>
            <p className="mt-1 text-secondary">{education.degree}</p>
            <p className="mt-1 text-sm text-muted">{education.period}</p>
            {education.status && (
              <p className="mt-2 inline-block rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-medium text-success">
                {education.status}
              </p>
            )}

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-text">
                  <BookOpen className="h-4 w-4 text-accent-secondary" aria-hidden />
                  Relevant coursework
                </div>
                <ul className="space-y-2 text-sm text-secondary">
                  {education.coursework.map((course) => (
                    <li key={course} className="flex gap-2">
                      <span className="text-accent">·</span>
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-3 text-sm font-semibold text-text">Academic interests</p>
                <ul className="space-y-2 text-sm text-secondary">
                  {education.interests.map((interest) => (
                    <li key={interest} className="flex gap-2">
                      <span className="text-accent">·</span>
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
