const variants = {
  primary:
    'bg-accent text-white hover:bg-accent-hover shadow-lg shadow-accent/20',
  secondary:
    'border border-border bg-surface text-text hover:border-accent/50 hover:bg-surface/80',
  ghost: 'text-secondary hover:text-accent',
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
    'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

  const classes = `${base} ${variants[variant] ?? variants.primary} ${className}`

  if (href) {
    const isHash = href.startsWith('#')
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(isHash ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
        {...rest}
      >
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  )
}
