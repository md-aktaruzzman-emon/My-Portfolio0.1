import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageSquare,
  Send,
  Terminal,
  MapPin,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import SectionShell from '../components/SectionShell'
import { site } from '../data/site'
import { TRANSITION_EASE, DURATION } from '../utils/motion'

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

function LinkedinIcon(props) {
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
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

// text-base on mobile prevents iOS Safari from automatically zooming into inputs!
const inputClass =
  'w-full rounded-xl border border-border bg-bg/90 px-4 py-3 text-base sm:text-sm text-text placeholder:text-muted/50 transition-all duration-200 focus:border-accent/60 focus:ring-1 focus:ring-accent/30 focus:outline-none'

export default function Contact() {
  const { contact } = site
  const [copied, setCopied] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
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
    setTimeout(() => setSent(false), 4500)
  }

  return (
    <SectionShell id="contact">
      <SectionHeading
        label="Connect / Network"
        title="Get In Touch"
        description={contact.cta}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left – Direct channels */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: DURATION.section, ease: TRANSITION_EASE }}
          className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-2xl shadow-black/20 sm:p-8 lg:col-span-5"
        >
          <div>
            <div className="mb-6 flex items-center gap-3 border-b border-border pb-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                <Terminal className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <h3 className="text-lg font-bold tracking-tight text-text">Direct Channels</h3>
                <p className="text-xs text-muted font-mono">Official communication links</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {/* Email */}
              <div className="group flex items-center justify-between rounded-xl border border-border bg-bg/80 p-3 sm:px-4 sm:py-3.5 transition-colors duration-200 hover:border-accent/40">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 pr-2">
                  <Mail className="h-4 w-4 shrink-0 text-accent transition-transform duration-200 group-hover:scale-110" />
                  <span className="truncate font-mono text-[11px] sm:text-[13px] font-medium text-text">
                    {contact.email}
                  </span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-lg border border-border bg-surface-hover px-2.5 py-1 font-mono text-[11px] text-secondary transition-colors hover:border-accent/40 hover:text-text cursor-pointer"
                  title="Copy email"
                  aria-label="Copy email address"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="flex items-center gap-1 text-success font-semibold"
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied!</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="flex items-center gap-1"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>

              {/* GitHub */}
              <motion.a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 2 }}
                className="group flex min-h-[46px] items-center justify-between rounded-xl border border-border bg-bg/80 p-3 sm:px-4 sm:py-3.5 transition-colors duration-200 hover:border-accent/40 cursor-pointer"
              >
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 pr-2">
                  <GithubIcon className="shrink-0 text-accent transition-transform duration-200 group-hover:scale-110" />
                  <span className="truncate font-mono text-xs font-medium text-text sm:text-[13px]">
                    {contact.githubHandle}
                  </span>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:text-accent group-hover:translate-x-0.5" />
              </motion.a>

              {/* LinkedIn */}
              <motion.a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 2 }}
                className="group flex min-h-[46px] items-center justify-between rounded-xl border border-border bg-bg/80 p-3 sm:px-4 sm:py-3.5 transition-colors duration-200 hover:border-accent/40 cursor-pointer"
              >
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 pr-2">
                  <LinkedinIcon className="shrink-0 text-accent transition-transform duration-200 group-hover:scale-110" />
                  <span className="truncate font-mono text-xs font-medium text-text sm:text-[13px]">
                    {contact.linkedinHandle}
                  </span>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:text-accent group-hover:translate-x-0.5" />
              </motion.a>
            </div>
          </div>

          {/* Location & availability */}
          <div className="mt-8 space-y-2 border-t border-border pt-5 font-mono text-[12px]">
            <div className="flex items-center justify-between text-muted">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                Location
              </span>
              <span className="text-text font-medium">{contact.location}</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-success/25 bg-success/8 px-3 py-2.5 text-success">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
              </span>
              <span className="font-medium text-[11px]">{contact.availability}</span>
            </div>
          </div>
        </motion.div>

        {/* Right – Message form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: DURATION.section, ease: TRANSITION_EASE }}
          className="rounded-2xl border border-border bg-surface p-5 shadow-2xl shadow-black/20 sm:p-8 lg:col-span-7"
        >
          <div className="mb-6 flex items-center gap-2.5 border-b border-border pb-4">
            <MessageSquare className="h-4 w-4 text-accent" aria-hidden />
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              Send a Direct Message
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-widest text-muted"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="e.g. Alex Mercer"
                  value={formData.name}
                  onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-widest text-muted"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="alex@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-widest text-muted"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                placeholder="Write your message or inquiry here..."
                value={formData.message}
                onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                className={`${inputClass} resize-none`}
              />
            </div>

            <div className="pt-1">
              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.96 }}
                type="submit"
                className="group inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-accent px-7 py-3 font-mono text-sm font-bold text-[#0d1117] shadow-lg shadow-accent/20 transition-all hover:bg-accent-hover hover:shadow-accent/30 cursor-pointer"
              >
                <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                <span>Send Message</span>
              </motion.button>
            </div>

            <AnimatePresence>
              {sent && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="flex items-center gap-2 font-mono text-xs text-success pt-1"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Opening your email client with the message prepared…</span>
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </SectionShell>
  )
}
