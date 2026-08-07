import { Code2, Link2, Mail } from 'lucide-react'
import { site } from '../data/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-navbar py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex gap-4">
          <a
            href={site.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg p-2 text-muted transition-colors hover:text-accent-secondary"
            aria-label="GitHub"
          >
            <Code2 className="h-5 w-5" />
          </a>
          <a
            href={site.contact.linkedin ?? '#contact'}
            className="rounded-lg p-2 text-muted transition-colors hover:text-accent-secondary"
            aria-label="LinkedIn"
          >
            <Link2 className="h-5 w-5" />
          </a>
          <a
            href={`mailto:${site.contact.email}`}
            className="rounded-lg p-2 text-muted transition-colors hover:text-accent-secondary"
            aria-label="Email"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
        <p className="text-center text-sm text-muted">
          © {year} {site.name}. {site.footer.tagline}
        </p>
      </div>
    </footer>
  )
}
