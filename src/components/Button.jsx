import { useRef, useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const variants = {
  primary:
    'bg-accent text-[#0d1117] font-semibold hover:bg-accent-hover shadow-lg shadow-accent/20 hover:shadow-accent/35 border border-accent/20 active:shadow-sm',
  secondary:
    'border border-border bg-surface-hover/50 text-text hover:border-accent/50 hover:bg-surface-hover hover:text-text shadow-sm hover:shadow-accent/10 active:bg-surface',
  ghost: 'text-secondary hover:text-text hover:bg-surface-hover/60',
  accent:
    'bg-accent/15 text-accent font-semibold border border-accent/30 hover:bg-accent/25 hover:border-accent/50 shadow-sm hover:shadow-accent/15',
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  href,
  onClick,
  type = 'button',
  magnetic = false,
  ...rest
}) {
  const btnRef = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isTouch, setIsTouch] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsTouch(window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768)
    }
  }, [])

  const handleMouseMove = (e) => {
    if (!magnetic || isTouch || shouldReduceMotion || !btnRef.current) return
    const { clientX, clientY } = e
    const { left, top, width, height } = btnRef.current.getBoundingClientRect()
    const middleX = clientX - (left + width / 2)
    const middleY = clientY - (top + height / 2)
    setPosition({ x: middleX * 0.15, y: middleY * 0.15 })
  }

  const handleMouseLeave = () => {
    if (magnetic) setPosition({ x: 0, y: 0 })
  }

  const base =
    'group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer'

  const classes = `${base} ${variants[variant] ?? variants.primary} ${className}`

  const motionProps = {
    whileHover: { scale: 1.025, y: -1.5 },
    whileTap: { scale: 0.96 },
    animate: magnetic && !isTouch && !shouldReduceMotion ? { x: position.x, y: position.y } : undefined,
    transition: { type: 'spring', stiffness: 400, damping: 25 },
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    ref: btnRef,
  }

  if (href) {
    const isHash = href.startsWith('#')
    return (
      <motion.a
        href={href}
        className={classes}
        onClick={onClick}
        {...(isHash ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
        {...motionProps}
        {...rest}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      {...motionProps}
      {...rest}
    >
      {children}
    </motion.button>
  )
}
