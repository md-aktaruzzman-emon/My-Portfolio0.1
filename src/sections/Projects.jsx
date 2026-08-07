import { ExternalLink } from 'lucide-react'
import Button from '../components/Button'
import ProjectCard from '../components/ProjectCard'
import SectionHeading from '../components/SectionHeading'
import SectionShell from '../components/SectionShell'
import { githubProfileUrl, projects } from '../data/projects'

export default function Projects() {
  return (
    <SectionShell id="projects">
      <SectionHeading
        label="Projects"
        title="GitHub repositories"
        description="All public projects from my GitHub account — portfolios, databases, and DSA practice."
      />
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">
          {projects.length} repositories · synced from GitHub
        </p>
        <Button href={githubProfileUrl} variant="secondary" className="!py-2 !text-xs">
          <ExternalLink className="h-4 w-4" aria-hidden />
          md-aktaruzzman-emon
        </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </SectionShell>
  )
}
