import { motion } from 'framer-motion'

export default function SectionHeading({ label, title, description, align = 'left' }) {
  const isCenter = align === 'center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`mb-12 md:mb-16 ${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}`}
    >
      {label && (
        <div className={`mb-4 flex items-center gap-2.5 ${isCenter ? 'justify-center' : ''}`}>
          <span className="h-px w-6 bg-accent/60" />
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            {label}
          </span>
        </div>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  )
}
