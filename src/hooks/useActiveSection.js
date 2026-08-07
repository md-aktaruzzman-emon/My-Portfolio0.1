import { useEffect, useState } from 'react'

const DEFAULT_THRESHOLD = 0.35

export function useActiveSection(sectionIds, options = {}) {
  const { rootMargin = '-20% 0px -55% 0px', threshold = DEFAULT_THRESHOLD } =
    options
  const [activeId, setActiveId] = useState(sectionIds[0] ?? 'home')

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin, threshold },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [sectionIds, rootMargin, threshold])

  return activeId
}
