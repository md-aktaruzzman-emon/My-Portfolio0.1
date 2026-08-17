import { motion } from 'framer-motion'
import { TRANSITION_EASE, DURATION } from '../utils/motion'

export default function SectionHeading({ label, title, description, align = 'left' }) {
  const isCenter = align === 'center'

  const containerVariants = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
    viewport: { once: true, margin: '-50px' },
  }

  const childVariants = {
    initial: { opacity: 0, y: 16 },
    whileInView: {
      opacity: 1,
      y: 0,
      transition: { duration: DURATION.section, ease: TRANSITION_EASE },
    },
    viewport: { once: true },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="initial"
      whileInView="whileInView"
      viewport={{ once: true, margin: '-50px' }}
      className={`mb-12 md:mb-16 ${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}`}
    >
      {label && (
        <motion.div
          variants={childVariants}
          className={`mb-3.5 flex items-center gap-2.5 ${isCenter ? 'justify-center' : ''}`}
        >
          <motion.span
            initial={{ width: 0 }}
            whileInView={{ width: 24 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1, ease: TRANSITION_EASE }}
            className="h-px bg-accent/60"
          />
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            {label}
          </span>
        </motion.div>
      )}
      <motion.h2
        variants={childVariants}
        className="text-3xl font-bold tracking-tight text-text sm:text-4xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={childVariants}
          className="mt-4 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}
