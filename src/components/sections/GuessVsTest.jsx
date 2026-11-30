import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { guessVsTest } from '../../data/growth'

export default function GuessVsTest() {
  return (
    <section className="section growth-guess" id="guess-vs-test">
      <div className="container">
        <SectionHeading
          title="Most Businesses Guess."
          highlight="We Test Until It Works."
          subtitle="Sound familiar? You're spending money — but you don't know what's actually converting."
        />
        <div className="growth-guess__grid">
          {guessVsTest.map((item, index) => (
            <article className={`growth-guess__card reveal d${index + 1}`} key={item.title}>
              <div className="growth-guess__visual">
                <span className="growth-guess__icon"><Icon name={item.icon} size={28} /></span>
                <span className="growth-guess__alert"><Icon name="x" size={11} strokeWidth={3} /> {item.badge}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
