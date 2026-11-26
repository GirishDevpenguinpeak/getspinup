import PageHero from '../components/ui/PageHero'
import Services from '../components/sections/Services'
import FinalCTA from '../components/sections/FinalCTA'
import { totalServices } from '../data/services'

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Everything You Need."
        highlight="One Partner."
        subtitle={`${totalServices} specialized services across 10 categories — mobile, web, Shopify, ERP/CRM, cloud, AI and more. Pick a category to explore.`}
      />
      <Services showHeading={false} />
      <FinalCTA />
    </>
  )
}
