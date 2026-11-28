import PageHero from '../components/ui/PageHero'
import FinalCTA from '../components/sections/FinalCTA'
import { heroVisuals } from '../data/heroVisuals'

export default function FAQPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions,"
        highlight="Answered."
        subtitle="Everything you need to know about working with us — timelines, costs, packages, reporting and support."
        visual={heroVisuals.faq}
      />
      <FinalCTA />
    </>
  )
}
