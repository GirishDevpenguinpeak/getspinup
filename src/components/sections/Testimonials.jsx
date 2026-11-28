import { useEffect, useRef, useState } from 'react'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { testimonials } from '../../data/growth'

const AUTOPLAY_MS = 5200

export default function Testimonials() {
  const [perView, setPerView] = useState(2)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const startX = useRef(null)

  const maxIndex = Math.max(0, testimonials.length - perView)
  const dotCount = maxIndex + 1

  useEffect(() => {
    const update = () => setPerView(window.innerWidth >= 820 ? 2 : 1)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex)
  }, [index, maxIndex])

  useEffect(() => {
    if (paused) return undefined
    const timer = window.setInterval(() => {
      setIndex((current) => (current >= maxIndex ? 0 : current + 1))
    }, AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [paused, maxIndex, index])

  const go = (direction) => {
    setIndex((current) => (current + direction + dotCount) % dotCount)
  }

  const onPointerDown = (event) => {
    startX.current = event.clientX
  }

  const onPointerUp = (event) => {
    if (startX.current === null) return
    const delta = event.clientX - startX.current
    startX.current = null
    if (Math.abs(delta) > 45) go(delta < 0 ? 1 : -1)
  }

  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <SectionHeading
          eyebrow="Client voices"
          title="The Work Speaks."
          highlight="So Do Our Clients."
          subtitle="Real outcomes from businesses that let us test, measure and grow with them."
        />

        <div
          className="testimonials__slider"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div
            className="testimonials__viewport"
            role="group"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') { event.preventDefault(); go(1) }
              if (event.key === 'ArrowLeft') { event.preventDefault(); go(-1) }
            }}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => { startX.current = null }}
          >
            <div
              className="testimonials__track"
              style={{ transform: `translateX(-${index * (100 / perView)}%)`, '--per-view': perView }}
            >
              {testimonials.map((item, slideIndex) => (
                <figure
                  className={`testimonial reveal d${(slideIndex % 4) + 1}`}
                  key={item.company}
                  aria-hidden={slideIndex < index || slideIndex >= index + perView}
                >
                  <div className="testimonial__card">
                    <Icon name="sparkles" size={22} className="testimonial__mark" />
                    <blockquote>“{item.quote}”</blockquote>
                    <div className="testimonial__rating" aria-label={`Rated ${item.rating} out of 5`}>
                      <div className="testimonial__stars" aria-hidden="true">
                        {Array.from({ length: 5 }, (_, starIndex) => (
                          <Icon
                            key={starIndex}
                            name="star"
                            size={16}
                            className={`testimonial__star ${starIndex < Math.round(item.rating) ? 'is-filled' : ''}`}
                          />
                        ))}
                      </div>
                      <span className="testimonial__rating-value">{item.rating.toFixed(1)}</span>
                    </div>
                    <figcaption>                      <span className={`testimonial__avatar testimonial__avatar--${item.tone}`}>{item.initials}</span>
                      <span className="testimonial__person">
                        <strong>{item.name}</strong>
                        <small>{item.role} · {item.company}</small>
                      </span>
                    </figcaption>
                  </div>
                </figure>
              ))}
            </div>
          </div>

          <div className="testimonials__controls">
            <button type="button" className="testimonials__arrow" onClick={() => go(-1)} aria-label="Previous testimonial">
              <Icon name="arrow-left" size={18} />
            </button>

            <div className="testimonials__pagination">
              <div className="testimonials__dots">
                {Array.from({ length: dotCount }, (_, dotIndex) => (
                  <button
                    type="button"
                    key={dotIndex}
                    className={`testimonials__dot ${dotIndex === index ? 'is-active' : ''}`}
                    onClick={() => setIndex(dotIndex)}
                    aria-label={`Go to testimonial ${dotIndex + 1}`}
                    aria-current={dotIndex === index}
                  />
                ))}
              </div>
              <span className="testimonials__counter">
                {String(index + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
              </span>
            </div>

            <button type="button" className="testimonials__arrow" onClick={() => go(1)} aria-label="Next testimonial">
              <Icon name="arrow-right" size={18} />
            </button>
          </div>

          <div className="testimonials__progress" aria-hidden="true">
            <i key={index} style={{ animationPlayState: paused ? 'paused' : 'running' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
