import {
  Brain,
  Rocket,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import SectionShell from '../components/SectionShell'
import { site } from '../data/site'

const iconMap = {
  brain: Brain,
  rocket: Rocket,
}

export default function Goals() {
  return (
    <SectionShell id="goals">
      <SectionHeading
        label="Goals"
        title="Learning roadmap"
        description="Where I am headed next — practical steps toward stronger engineering and career readiness."
      />

      <ol className="relative border-l border-border pl-8 md:pl-10">
        {site.goals.map((goal, index) => {
          const Icon = iconMap[goal.icon] ?? Rocket
          return (
            <li key={goal.title} className="relative pb-10 last:pb-0">
              <span className="absolute -left-[2.125rem] flex h-9 w-9 items-center justify-center rounded-full border border-accent/30 bg-bg text-accent-secondary md:-left-[2.375rem]">
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              {index < site.goals.length - 1 && (
                <span className="absolute -left-px top-9 h-[calc(100%-2.25rem)] w-px bg-border" />
              )}
              <h3 className="text-lg font-semibold text-text">{goal.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-secondary">
                {goal.description}
              </p>
            </li>
          )
        })}
      </ol>
    </SectionShell>
  )
}
