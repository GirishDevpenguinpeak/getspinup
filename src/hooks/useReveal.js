import { useEffect } from 'react'

/**
 * Adds `.visible` to `.reveal` elements as they enter the viewport.
 * Uses IntersectionObserver plus a lightweight scroll fallback so content
 * never stays hidden on mobile browsers (including iOS Safari).
 */
export function useReveal(routeKey = '') {
  useEffect(() => {
    const targets = [...document.querySelectorAll('.reveal:not(.visible)')]
    if (!targets.length) return undefined

    const reveal = (el) => {
      if (el.classList.contains('visible')) return
      el.classList.add('visible')
      observer?.unobserve(el)
    }

    // Fallback for browsers where IntersectionObserver is missing or fires late.
    const checkViewport = () => {
      const limit = window.innerHeight * 0.95
      targets.forEach((el) => {
        if (el.getBoundingClientRect().top < limit) reveal(el)
      })
    }

    let observer
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => entries.forEach((entry) => entry.isIntersecting && reveal(entry.target)),
        { threshold: 0.06, rootMargin: '0px 0px 10% 0px' },
      )
      targets.forEach((el) => observer.observe(el))
    }

    checkViewport()
    window.addEventListener('scroll', checkViewport, { passive: true })
    window.addEventListener('resize', checkViewport)

    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', checkViewport)
      window.removeEventListener('resize', checkViewport)
    }
  }, [routeKey])
}
