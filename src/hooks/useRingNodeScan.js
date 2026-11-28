import { useLayoutEffect, useRef } from 'react'

/**
 * Syncs a border-only highlight on orbiting nodes with the rotating ring dot.
 * The ring starts at the top and makes one full turn in `duration` seconds.
 */
export default function useRingNodeScan(duration) {
  const orbitRef = useRef(null)
  const nodeRefs = useRef([])

  useLayoutEffect(() => {
    const orbit = orbitRef.current
    if (!orbit) return undefined

    const syncScanTiming = () => {
      const cx = orbit.clientWidth / 2
      const cy = orbit.clientHeight / 2
      nodeRefs.current.forEach((node) => {
        if (!node) return
        const dx = node.offsetLeft + node.offsetWidth / 2 - cx
        const dy = node.offsetTop + node.offsetHeight / 2 - cy
        let deg = Math.atan2(dx, -dy) * 180 / Math.PI
        if (deg < 0) deg += 360
        if (deg > 355) deg = 0
        node.style.setProperty('--scan-at', `${(deg / 360 * duration).toFixed(2)}s`)
      })
    }

    syncScanTiming()
    const raf = typeof requestAnimationFrame === 'undefined' ? null : requestAnimationFrame(syncScanTiming)
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(syncScanTiming)
    if (observer) {
      observer.observe(orbit)
      nodeRefs.current.forEach((node) => node && observer.observe(node))
    }
    window.addEventListener('resize', syncScanTiming)
    return () => {
      if (raf !== null) cancelAnimationFrame(raf)
      observer?.disconnect()
      window.removeEventListener('resize', syncScanTiming)
    }
  }, [duration])

  return { orbitRef, nodeRefs }
}
