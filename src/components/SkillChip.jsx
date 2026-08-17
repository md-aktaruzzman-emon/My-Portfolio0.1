import { motion } from 'framer-motion'

const levelStyles = {
  Strong: 'bg-accent/15 text-accent border-accent/25',
  'Daily Use': 'bg-accent/15 text-accent border-accent/25',
  'Active Practice': 'bg-accent/15 text-accent border-accent/25',
  Comfortable: 'bg-secondary/10 text-secondary border-secondary/20',
  Learning: 'bg-success/10 text-success border-success/20',
  'In Progress': 'bg-success/10 text-success border-success/20',
  Deployment: 'bg-muted/10 text-muted border-muted/20',
}

export default function SkillChip({ label, level }) {
  const levelStyle = levelStyles[level] ?? 'bg-surface text-muted border-border'
  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -1.5 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 450, damping: 25 }}
      className="group inline-flex items-center gap-2 rounded-lg border border-border bg-surface-hover/40 px-3 py-1.5 font-mono text-xs text-text shadow-sm transition-colors hover:border-accent/40 hover:bg-surface-hover cursor-default"
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent transition-transform duration-200 group-hover:scale-125" />
      <span>{label}</span>
      {level && (
        <span
          className={`rounded border px-1.5 py-0.5 text-[10px] font-medium font-sans ${levelStyle}`}
        >
          {level}
        </span>
      )}
    </motion.div>
  )
}
