import PageHero from '../components/ui/PageHero'
import Services from '../components/sections/Services'
import FinalCTA from '../components/sections/FinalCTA'
import { totalCategories, totalServices } from '../data/services'
import { heroVisuals } from '../data/heroVisuals'

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Everything You Need."
        highlight="One Partner."
        subtitle={`${totalServices} specialized services across ${totalCategories} categories — mobile, web, Shopify, ERP/CRM, Zoho, Odoo, GHL, cloud, AI and more. Pick a category to explore.`}
        visual={heroVisuals.services}
      />
      <Services showHeading={false} />
      <FinalCTA />
    </>
  )
}
