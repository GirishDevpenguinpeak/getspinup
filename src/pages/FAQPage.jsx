import PageHero from '../components/ui/PageHero'
import FAQ from '../components/sections/FAQ'
import FinalCTA from '../components/sections/FinalCTA'

export default function FAQPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions,"
        highlight="Answered."
        subtitle="Everything you need to know about working with us — timelines, costs, IP, communication and support."
      />
      <FAQ showHeading={false} />
      <FinalCTA />
    </>
  )
}
