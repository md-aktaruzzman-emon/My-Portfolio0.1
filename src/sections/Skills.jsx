import SkillChip from '../components/SkillChip'
import SectionHeading from '../components/SectionHeading'
import SectionShell from '../components/SectionShell'
import { skillGroups, skillTiers } from '../data/skills'

export default function Skills() {
  return (
    <SectionShell id="skills">
      <SectionHeading
        label="Skills"
        title="What I work with"
        description="Grouped by area — levels are realistic for a student still building depth."
      />

      <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-2xl border border-border bg-surface p-6 shadow-lg shadow-black/20 transition-colors hover:border-accent/40"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-muted">
              {group.tier}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-text">{group.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <SkillChip key={skill} label={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-surface p-6 md:p-8">
        <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-secondary">
          Comfort snapshot
        </h3>
        <div className="grid gap-6 md:grid-cols-3">
          {skillTiers.map((tier) => (
            <div key={tier.label}>
              <p className="mb-3 text-sm font-medium text-accent">{tier.label}</p>
              <div className="flex flex-wrap gap-2">
                {tier.items.map((item) => (
                  <SkillChip key={item} label={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  )
}
