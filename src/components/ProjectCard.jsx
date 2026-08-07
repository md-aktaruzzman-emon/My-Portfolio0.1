import { motion } from 'framer-motion'
import { Code2, ExternalLink } from 'lucide-react'
import Button from './Button'

const statusStyles = {
  'In Progress': 'bg-accent/15 text-accent-secondary border-accent/30',
  Active: 'bg-success/15 text-success border-success/30',
  Planned: 'bg-surface text-muted border-border',
}

export default function ProjectCard({ project }) {
  const statusClass =
    statusStyles[project.status] ?? 'bg-surface text-secondary border-border'

  return (
    <motion.article
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-lg shadow-black/20 transition-colors hover:border-accent/40"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold text-text">{project.title}</h3>
        <span
          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusClass}`}
        >
          {project.status}
        </span>
      </div>
      <p className="mb-2 text-sm font-medium text-accent-secondary">{project.impact}</p>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-secondary">
        {project.description}
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-border bg-bg px-2 py-0.5 text-xs text-secondary"
          >
            {tech}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          href={project.github}
          variant="secondary"
          className="!px-4 !py-2 text-xs"
        >
          <Code2 className="h-4 w-4" aria-hidden />
          GitHub
        </Button>
        {project.liveUrl ? (
          <Button
            href={project.liveUrl}
            variant="primary"
            className="!px-4 !py-2 text-xs"
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
            Live demo
          </Button>
        ) : (
          <span className="inline-flex items-center rounded-xl border border-border px-4 py-2 text-xs text-muted">
            Demo coming soon
          </span>
        )}
      </div>
    </motion.article>
  )
}
