import { ExternalLink, Folder, Sparkles, Eye } from 'lucide-react'
import Button from './Button'
import TiltCard from './TiltCard'
import SpotlightCard from './SpotlightCard'

const statusStyles = {
  'In Progress': 'bg-accent/12 text-accent border-accent/25',
  Active: 'bg-success/12 text-success border-success/25',
  Planned: 'bg-surface-hover text-muted border-border',
}

function GithubIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

export default function ProjectCard({ project, onViewDetails }) {
  const statusClass = statusStyles[project.status] ?? 'bg-surface-hover text-secondary border-border'
  const isLiveOrActive = project.status === 'Active' || project.status === 'In Progress'

  return (
    <TiltCard maxTilt={3.5} scale={1.015} className="h-full">
      <SpotlightCard className="h-full rounded-2xl">
        <article className="group relative flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-xl shadow-black/20 transition-all duration-300 hover:border-accent/40 hover:shadow-2xl hover:shadow-accent/8 cursor-default">
          <div>
            {/* Header: category + status */}
            <div className="mb-4 flex items-center justify-between gap-2 pb-3 border-b border-border">
              <div className="flex items-center gap-1.5">
                <Folder className="h-3.5 w-3.5 text-accent/70 transition-transform duration-200 group-hover:scale-110" />
                <span className="font-mono text-[11px] text-muted">{project.category || 'Repository'}</span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`shrink-0 flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${statusClass}`}
                >
                  {isLiveOrActive && (
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
                    </span>
                  )}
                  {project.status}
                </span>

                {onViewDetails && (
                  <button
                    type="button"
                    onClick={() => onViewDetails(project)}
                    className="flex h-6 w-6 items-center justify-center rounded-lg border border-border bg-surface-hover/80 text-muted transition-colors hover:border-accent/40 hover:text-accent cursor-pointer"
                    title="Quick preview details"
                    aria-label={`View details for ${project.title}`}
                  >
                    <Eye className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Title */}
            <h3
              onClick={() => onViewDetails && onViewDetails(project)}
              className="text-base font-bold leading-snug text-text transition-colors duration-200 group-hover:text-accent cursor-pointer"
            >
              {project.title}
            </h3>

            {/* Impact highlight */}
            <p className="mt-2 mb-3 flex items-start gap-1.5 text-xs font-semibold text-accent/85">
              <Sparkles className="h-3 w-3 mt-0.5 shrink-0 transition-transform duration-300 group-hover:rotate-12" />
              <span>{project.impact}</span>
            </p>

            {/* Description */}
            <p className="text-[13px] leading-relaxed text-secondary line-clamp-3">{project.description}</p>
          </div>

          <div className="mt-5">
            {/* Tech stack */}
            <div className="mb-4 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border/70 bg-bg/80 px-2 py-0.5 font-mono text-[11px] text-secondary transition-colors duration-200 hover:border-accent/30 hover:text-text"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 border-t border-border/60 pt-3.5">
              <Button
                href={project.github}
                variant="secondary"
                className="!px-3 !py-1.5 !text-xs flex-1"
              >
                <GithubIcon className="transition-transform duration-200 group-hover:scale-110" aria-hidden />
                <span>Code</span>
              </Button>

              {project.liveUrl ? (
                <Button
                  href={project.liveUrl}
                  variant="accent"
                  className="!px-3 !py-1.5 !text-xs flex-1"
                >
                  <span>Demo</span>
                  <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </Button>
              ) : (
                <button
                  type="button"
                  onClick={() => onViewDetails && onViewDetails(project)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border bg-bg/60 px-3 py-1.5 font-mono text-[11px] text-accent/80 hover:border-accent/40 hover:bg-surface-hover transition-colors cursor-pointer"
                >
                  <span>Details</span>
                </button>
              )}
            </div>
          </div>
        </article>
      </SpotlightCard>
    </TiltCard>
  )
}
