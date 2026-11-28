import { useEffect } from 'react'

/**
 * Adds `.visible` to `.reveal` elements and `.in-view` to sections when they
 * enter the viewport. A MutationObserver catches elements rendered later
 * (service tabs, case-study filters, accordion panels), and a rAF-throttled
 * scroll fallback makes sure nothing stays hidden on mobile browsers.
 */
export function useReveal(routeKey = '') {
  useEffect(() => {
    const seen = new WeakSet()
    let observer
    let frame = 0
    let timer = 0

    const activate = (el) => {
      const isReveal = el.classList.contains('reveal')
      const activeClass = isReveal ? 'visible' : 'in-view'
      if (el.classList.contains(activeClass)) return
      el.classList.add(activeClass)
      observer?.unobserve(el)
      seen.delete(el)
    }

    const targets = () => [
      ...document.querySelectorAll('.reveal:not(.visible), section:not(.in-view)'),
    ]

    const checkViewport = () => {
      const limit = window.innerHeight * 0.92
      targets().forEach((el) => {
        const rect = el.getBoundingClientRect()
        const isReveal = el.classList.contains('reveal')
        const shouldShow = isReveal
          ? rect.top < limit
          : rect.top < limit && rect.bottom > 0
        if (shouldShow) activate(el)
      })
    }

    const scheduleCheck = () => {
      // Run synchronously so hidden/background tabs still reveal content.
      checkViewport()
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(checkViewport)
    }

    const observe = () => {
      targets().forEach((el) => {
        if (seen.has(el)) return
        seen.add(el)
        observer?.observe(el)
      })
      scheduleCheck()
    }

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => entries.forEach((entry) => entry.isIntersecting && activate(entry.target)),
        { threshold: 0.01, rootMargin: '0px 0px 15% 0px' },
      )
    }

    observe()
    timer = window.setTimeout(observe, 120)

    const mutations = new MutationObserver(observe)
    mutations.observe(document.body, { childList: true, subtree: true })

    window.addEventListener('scroll', scheduleCheck, { passive: true })
    window.addEventListener('resize', scheduleCheck)

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
      observer?.disconnect()
      mutations.disconnect()
      window.removeEventListener('scroll', scheduleCheck)
      window.removeEventListener('resize', scheduleCheck)
    }
  }, [routeKey])
}
