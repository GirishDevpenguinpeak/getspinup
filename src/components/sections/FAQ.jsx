import { useState } from 'react'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { faqs } from '../../data/faqs'

export default function FAQ({ showHeading = true }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section faq" id="faq">
      <div className={`container faq__grid ${showHeading ? '' : 'faq__grid--wide'}`.trim()}>
        {showHeading && (
          <SectionHeading
            eyebrow="FAQ"
            title="Questions,"
            highlight="Answered."
            subtitle="Everything you need to know before we start building together."
            align="left"
          />
        )}
        <div className="faq__list reveal d1">
          {faqs.map((faq, index) => (
            <div className={`faq__item ${openIndex === index ? 'is-open' : ''}`} key={faq.question}>
              <button
                type="button"
                className="faq__question"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                aria-expanded={openIndex === index}
              >
                <span>{faq.question}</span>
                <Icon name="plus" size={18} className="faq__plus" />
              </button>
              <div className="faq__answer"><p>{faq.answer}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
