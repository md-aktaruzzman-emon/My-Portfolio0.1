import { useRef, useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function TiltCard({
  children,
  className = '',
  maxTilt = 3.5,
  perspective = 1000,
  scale = 1.015,
  ...rest
}) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const [isTouch, setIsTouch] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    // Detect touch-only devices to disable 3D tilt
    if (typeof window !== 'undefined') {
      setIsTouch(window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768)
    }
  }, [])

  const handleMouseMove = (e) => {
    if (isTouch || shouldReduceMotion || !cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = ((y - centerY) / centerY) * -maxTilt
    const rotateY = ((x - centerX) / centerX) * maxTilt

    setTilt({ x: rotateX, y: rotateY })
  }

  const handleMouseEnter = () => {
    if (!isTouch && !shouldReduceMotion) setIsHovered(true)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    setTilt({ x: 0, y: 0 })
  }

  if (isTouch || shouldReduceMotion) {
    return (
      <div className={`h-full ${className}`} {...rest}>
        {children}
      </div>
    )
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: `${perspective}px` }}
      className={`h-full ${className}`}
      {...rest}
    >
      <motion.div
        animate={{
          rotateX: isHovered ? tilt.x : 0,
          rotateY: isHovered ? tilt.y : 0,
          scale: isHovered ? scale : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 350,
          damping: 25,
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  )
}
