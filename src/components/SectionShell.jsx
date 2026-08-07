import { motion } from 'framer-motion'

export default function SectionShell({
  id,
  children,
  className = '',
  animate = true,
}) {
  const Wrapper = animate ? motion.section : 'section'
  const motionProps = animate
    ? {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-80px' },
        transition: { duration: 0.4, ease: 'easeOut' },
      }
    : {}

  return (
    <Wrapper id={id} className={`scroll-mt-24 py-20 md:py-24 ${className}`} {...motionProps}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
    </Wrapper>
  )
}
