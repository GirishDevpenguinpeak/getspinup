import PageHero from '../components/ui/PageHero'
import Engagement from '../components/sections/Engagement'
import WhyUs from '../components/sections/WhyUs'
import FinalCTA from '../components/sections/FinalCTA'
import { heroVisuals } from '../data/heroVisuals'

export default function WhyUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Why SpinUp"
        title="Why Work"
        highlight="With SpinUp."
        subtitle="One accountable team for strategy, design, engineering, cloud and AI — with engagement models that fit how you work."
        visual={heroVisuals.whyUs}
      />
      <Engagement showHeading={false} />
      <WhyUs showHeading={false} />
      <FinalCTA />
    </>
  )
}
