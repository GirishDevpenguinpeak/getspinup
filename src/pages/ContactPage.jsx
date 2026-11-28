import PageHero from '../components/ui/PageHero'
import Contact from '../components/sections/Contact'
import { heroVisuals } from '../data/heroVisuals'

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get started"
        title="Let’s Talk About"
        highlight="Your Project."
        subtitle="Share a few details and we’ll come back with smart questions, an honest recommendation and a cost estimate within 24 hours."
        visual={heroVisuals.contact}
      />
      <Contact showHeading={false} />
    </>
  )
}
