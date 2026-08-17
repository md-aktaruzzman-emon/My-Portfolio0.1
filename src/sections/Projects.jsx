import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, FolderGit2 } from 'lucide-react'
import Button from '../components/Button'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import SectionHeading from '../components/SectionHeading'
import SectionShell from '../components/SectionShell'
import { githubProfileUrl, projects } from '../data/projects'
import { TRANSITION_EASE, DURATION, SPRING } from '../utils/motion'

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

const categories = ['All', 'Web Application', 'Database System', 'Systems & C++']

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeModalProject, setActiveModalProject] = useState(null)

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter((p) => {
        if (selectedCategory === 'Web Application') {
          return p.category?.toLowerCase().includes('web') || p.stack?.some(s => ['React', 'Node.js', 'Express', 'Tailwind CSS'].includes(s))
        }
        if (selectedCategory === 'Database System') {
          return p.category?.toLowerCase().includes('database') || p.stack?.some(s => ['PostgreSQL', 'MySQL', 'MongoDB'].includes(s))
        }
        if (selectedCategory === 'Systems & C++') {
          return p.category?.toLowerCase().includes('systems') || p.stack?.some(s => ['C++', 'Algorithms', 'DSA'].includes(s))
        }
        return true
      })

  return (
    <SectionShell id="projects">
      <SectionHeading
        label="Featured Projects"
        title="Software & Academic Work"
        description="Selected repositories demonstrating practical web applications, relational database design, and C++ algorithm implementations."
      />

      {/* Repo stats bar + Swipeable Category filter */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: DURATION.section, ease: TRANSITION_EASE }}
        className="mb-8 flex flex-col gap-3.5 sm:gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-surface/60 p-3 sm:px-5 backdrop-blur-sm shadow-sm"
      >
        {/* Swipeable Category Pills on Mobile with no-scrollbar */}
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto py-0.5 -mx-1 px-1 sm:mx-0 sm:px-0">
          {categories.map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`relative shrink-0 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer min-h-[36px] flex items-center ${
                  active ? 'text-accent font-semibold' : 'text-secondary hover:text-text'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeCategoryPill"
                    className="absolute inset-0 rounded-lg bg-accent/12 ring-1 ring-accent/25"
                    transition={SPRING.gentle}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            )
          })}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 border-t border-border/40 pt-2.5 sm:border-0 sm:pt-0">
          <div className="flex items-center gap-2 font-mono text-xs text-muted">
            <FolderGit2 className="h-4 w-4 text-accent/80" />
            <span>
              <span className="font-semibold text-text">{filteredProjects.length}</span> repos
            </span>
          </div>

          <Button href={githubProfileUrl} variant="secondary" className="!py-1.5 !px-3 !text-xs min-h-[36px]">
            <GithubIcon className="text-accent transition-transform duration-200 group-hover:scale-110" aria-hidden />
            <span>@md-aktaruzzman-emon</span>
            <ExternalLink className="h-3 w-3 text-muted transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </Button>
        </div>
      </motion.div>

      {/* Cards grid with layout reordering */}
      <motion.div layout className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.slug}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: TRANSITION_EASE }}
              className="h-full"
            >
              <ProjectCard
                project={project}
                onViewDetails={setActiveModalProject}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Project Details Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </SectionShell>
  )
}
