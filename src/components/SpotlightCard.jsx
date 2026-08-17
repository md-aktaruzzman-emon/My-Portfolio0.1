import { useRef, useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(88, 166, 255, 0.12)',
  size = 350,
  ...rest
}) {
  const cardRef = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)
  const [isTouch, setIsTouch] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsTouch(window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768)
    }
  }, [])

  const handleMouseMove = (e) => {
    if (isTouch || shouldReduceMotion || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  const handleMouseEnter = () => {
    if (!isTouch && !shouldReduceMotion) setOpacity(1)
  }

  const handleMouseLeave = () => {
    setOpacity(0)
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
      {...rest}
    >
      {!isTouch && !shouldReduceMotion && (
        <motion.div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-10"
          style={{
            opacity,
            background: `radial-gradient(${size}px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 80%)`,
          }}
        />
      )}
      {children}
    </div>
  )
}
