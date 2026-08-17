import { motion } from 'framer-motion'
import { Code, Shield, Wrench, Cpu, CheckCircle2 } from 'lucide-react'
import SkillChip from '../components/SkillChip'
import SectionHeading from '../components/SectionHeading'
import SectionShell from '../components/SectionShell'
import { skillGroups, skillTiers } from '../data/skills'
import { TRANSITION_EASE, DURATION } from '../utils/motion'

const categoryIcons = [Code, Wrench, Shield, Cpu]

const tierDotColors = {
  accent: 'bg-accent',
  sky: 'bg-secondary',
  emerald: 'bg-success',
}

export default function Skills() {
  return (
    <SectionShell id="skills">
      <SectionHeading
        label="Technical Skills"
        title="Languages, Tools & Expertise"
        description="Organized by domain. Skill labels reflect realistic proficiency for an active CSE undergraduate — no fake bars, just honest signals."
      />

      {/* 4-column skill groups */}
      <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, index) => {
          const Icon = categoryIcons[index % categoryIcons.length]
          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: DURATION.section, delay: index * 0.08, ease: TRANSITION_EASE }}
              whileHover={{ y: -4 }}
              className="group flex flex-col rounded-2xl border border-border bg-surface p-5 shadow-xl shadow-black/10 transition-all duration-300 hover:border-accent/35 hover:shadow-accent/5 cursor-default"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-bg text-accent shadow-sm transition-all duration-200 group-hover:border-accent/40 group-hover:bg-accent/15 group-hover:scale-105">
                  <Icon className="h-4.5 w-4.5 transition-transform duration-200 group-hover:scale-110" aria-hidden />
                </div>
                <span className="rounded-full border border-accent/20 bg-accent/8 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-accent transition-colors group-hover:bg-accent/15">
                  {group.tier}
                </span>
              </div>

              <h3 className="mb-3.5 text-sm font-bold text-text group-hover:text-accent transition-colors duration-200">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <SkillChip
                    key={typeof skill === 'string' ? skill : skill.name}
                    label={typeof skill === 'string' ? skill : skill.name}
                    level={typeof skill === 'object' ? skill.level : undefined}
                  />
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Proficiency breakdown panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: DURATION.section, delay: 0.2, ease: TRANSITION_EASE }}
        className="rounded-2xl border border-border bg-surface/80 p-6 shadow-xl shadow-black/20 md:p-8"
      >
        <div className="mb-6 flex items-center gap-2.5 border-b border-border pb-4">
          <CheckCircle2 className="h-4 w-4 text-accent" />
          <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            Proficiency Overview
          </h3>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {skillTiers.map((tier, i) => (
            <motion.div
              key={tier.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.25 + i * 0.08, ease: TRANSITION_EASE }}
              whileHover={{ y: -2 }}
              className="rounded-xl border border-border/70 bg-bg/60 p-4 transition-colors hover:border-accent/30"
            >
              <div className="mb-3 flex items-center gap-2">
                <span className={`h-2 w-2 shrink-0 rounded-full ${tierDotColors[tier.color] ?? 'bg-muted'}`} />
                <p className="font-mono text-xs font-semibold text-text">{tier.label}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {tier.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs text-secondary transition-colors hover:border-accent/30 hover:text-text"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionShell>
  )
}
