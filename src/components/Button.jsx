import { motion } from 'framer-motion'

const variants = {
  primary:
    'bg-accent text-[#0d1117] font-semibold hover:bg-accent-hover shadow-lg shadow-accent/20 hover:shadow-accent/35 border border-accent/20',
  secondary:
    'border border-border bg-surface-hover/50 text-text hover:border-accent/50 hover:bg-surface-hover hover:text-text shadow-sm hover:shadow-accent/8',
  ghost: 'text-secondary hover:text-text hover:bg-surface-hover/60',
  accent:
    'bg-accent/15 text-accent font-semibold border border-accent/30 hover:bg-accent/25 hover:border-accent/50 shadow-sm hover:shadow-accent/10',
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  href,
  onClick,
  type = 'button',
  ...rest
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer'

  const classes = `${base} ${variants[variant] ?? variants.primary} ${className}`

  if (href) {
    const isHash = href.startsWith('#')
    return (
      <motion.a
        whileHover={{ scale: 1.03, y: -1 }}
        whileTap={{ scale: 0.97 }}
        href={href}
        className={classes}
        onClick={onClick}
        {...(isHash ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
        {...rest}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.97 }}
      type={type}
      className={classes}
      onClick={onClick}
      {...rest}
    >
      {children}
    </motion.button>
  )
}
