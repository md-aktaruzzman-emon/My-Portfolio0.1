import { motion } from 'framer-motion'
import { ExternalLink, FolderGit2 } from 'lucide-react'
import Button from '../components/Button'
import ProjectCard from '../components/ProjectCard'
import SectionHeading from '../components/SectionHeading'
import SectionShell from '../components/SectionShell'
import { githubProfileUrl, projects } from '../data/projects'

function GithubIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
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

export default function Projects() {
  return (
    <SectionShell id="projects">
      <SectionHeading
        label="Featured Projects"
        title="Software & Academic Work"
        description="Selected repositories demonstrating practical web applications, relational database design, and C++ algorithm implementations."
      />

      {/* Repo stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface/60 px-5 py-3.5 backdrop-blur-sm"
      >
        <div className="flex items-center gap-2 font-mono text-xs text-secondary">
          <FolderGit2 className="h-4 w-4 text-accent" />
          <span>
            Showing{' '}
            <span className="font-semibold text-text">{projects.length}</span> public repositories
          </span>
        </div>

        <Button href={githubProfileUrl} variant="secondary" className="!py-1.5 !px-3.5 !text-xs">
          <GithubIcon className="text-accent" aria-hidden />
          <span>@md-aktaruzzman-emon</span>
          <ExternalLink className="h-3 w-3 text-muted" aria-hidden />
        </Button>
      </motion.div>

      {/* Cards grid */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.42, delay: index * 0.075 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </SectionShell>
  )
}
