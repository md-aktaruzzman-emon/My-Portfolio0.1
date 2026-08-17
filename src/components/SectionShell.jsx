import { motion } from 'framer-motion'
import { TRANSITION_EASE, DURATION } from '../utils/motion'

export default function SectionShell({
  id,
  children,
  className = '',
  animate = true,
  hasDivider = true,
}) {
  const Wrapper = animate ? motion.section : 'section'
  const motionProps = animate
    ? {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: DURATION.section, ease: TRANSITION_EASE },
      }
    : {}

  return (
    <Wrapper
      id={id}
      className={`relative scroll-mt-20 py-20 md:py-28 ${className}`}
      {...motionProps}
    >
      {hasDivider && (
        <div className="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-border to-transparent" />
      )}
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
    </Wrapper>
  )
}
