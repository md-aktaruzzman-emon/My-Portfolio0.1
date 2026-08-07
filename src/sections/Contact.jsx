import { useState } from 'react'
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  Mail,
  MessageSquare,
  Send,
  Terminal,
} from 'lucide-react'
import SectionShell from '../components/SectionShell'
import { site } from '../data/site'

function LinkedinIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}


export default function Contact() {
  const { contact } = site
  const [copied, setCopied] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return
    const subject = encodeURIComponent(`Portfolio Message from ${formData.name}`)
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <SectionShell id="contact" className="py-16 md:py-24">
      {/* Header section matching screenshot */}
      <div className="mb-12">
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-accent-secondary sm:text-sm">
          07. NETWORK / CONNECT
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-text sm:text-4xl lg:text-5xl">
          Get In Touch
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-secondary sm:text-lg">
          Interested in discussing software engineering, systems projects, database
          architectures, or internship opportunities? Reach out directly.
        </p>
      </div>

      {/* Two-column layout grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Direct Contact & Channels */}
        <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-xl shadow-black/20 sm:p-8 lg:col-span-5">
          <div>
            {/* Terminal prompt icon */}
            <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 bg-accent/15 text-accent-secondary">
              <Terminal className="h-5 w-5" aria-hidden />
            </div>

            <h3 className="text-xl font-bold tracking-tight text-text">
              Direct Contact &amp; Channels
            </h3>
            <p className="mt-1 mb-6 text-sm text-secondary">
              Connect with me through my real profiles and repositories below:
            </p>

            {/* Interactive Channels List */}
            <div className="space-y-3">
              {/* Email channel item with Copy button */}
              <div className="group flex items-center justify-between rounded-xl border border-border bg-bg/80 px-4 py-3.5 transition-colors hover:border-accent/40">
                <div className="flex items-center gap-3 min-w-0 pr-2">
                  <Mail className="h-4 w-4 shrink-0 text-secondary group-hover:text-accent-secondary" />
                  <span className="truncate font-mono text-xs font-medium text-text sm:text-sm">
                    {contact.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center justify-center rounded-lg p-1.5 text-muted transition-colors hover:bg-surface hover:text-text"
                  title="Copy email address"
                  aria-label="Copy email"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-success" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* GitHub channel item */}
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-border bg-bg/80 px-4 py-3.5 transition-colors hover:border-accent/40"
              >
                <div className="flex items-center gap-3 min-w-0 pr-2">
                  <Code2 className="h-4 w-4 shrink-0 text-secondary group-hover:text-accent-secondary" />
                  <span className="truncate font-mono text-xs font-medium text-text sm:text-sm">
                    {contact.githubHandle}
                  </span>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent-secondary" />
              </a>

              {/* LinkedIn channel item */}
              <a
                href={contact.linkedin || '#contact'}
                target={contact.linkedin ? '_blank' : undefined}
                rel={contact.linkedin ? 'noopener noreferrer' : undefined}
                className="group flex items-center justify-between rounded-xl border border-border bg-bg/80 px-4 py-3.5 transition-colors hover:border-accent/40"
              >
                <div className="flex items-center gap-3 min-w-0 pr-2">
                  <LinkedinIcon className="h-4 w-4 shrink-0 text-secondary group-hover:text-accent-secondary" />
                  <span className="truncate text-xs font-medium text-text sm:text-sm">
                    Connect on LinkedIn
                  </span>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent-secondary" />
              </a>
            </div>
          </div>

          {/* Footer status inside left card */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 font-mono text-xs">
            <span className="text-muted">Location: {contact.location}</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-success">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              Available for Internships
            </span>
          </div>
        </div>

        {/* Right Column: Send a Message Form */}
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-xl shadow-black/20 sm:p-8 lg:col-span-7">
          <div className="mb-6 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent-secondary">
            <MessageSquare className="h-4 w-4" aria-hidden />
            SEND A MESSAGE
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] font-medium tracking-wider uppercase text-muted"
                >
                  YOUR NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full rounded-xl border border-border bg-bg/80 px-4 py-3 text-sm text-text placeholder:text-muted/60 transition-all focus:border-accent-secondary focus:ring-1 focus:ring-accent-secondary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] font-medium tracking-wider uppercase text-muted"
                >
                  YOUR EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="address@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="w-full rounded-xl border border-border bg-bg/80 px-4 py-3 text-sm text-text placeholder:text-muted/60 transition-all focus:border-accent-secondary focus:ring-1 focus:ring-accent-secondary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] font-medium tracking-wider uppercase text-muted"
              >
                MESSAGE
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                placeholder="Write your message here..."
                value={formData.message}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, message: e.target.value }))
                }
                className="w-full resize-none rounded-xl border border-border bg-bg/80 px-4 py-3 text-sm text-text placeholder:text-muted/60 transition-all focus:border-accent-secondary focus:ring-1 focus:ring-accent-secondary focus:outline-none"
              />
            </div>

            <div className="pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-secondary px-6 py-3 font-mono text-sm font-semibold text-bg transition-all duration-200 hover:bg-accent-secondary/90 hover:shadow-lg hover:shadow-accent-secondary/20 focus-visible:outline-2 focus-visible:outline-accent-secondary"
              >
                <Send className="h-4 w-4" aria-hidden />
                Send Message
              </button>
            </div>

            {sent && (
              <p className="font-mono text-xs text-success animate-fade-in">
                ✓ Message form prepared! Opening your mail client...
              </p>
            )}
          </form>
        </div>
      </div>
    </SectionShell>
  )
}

