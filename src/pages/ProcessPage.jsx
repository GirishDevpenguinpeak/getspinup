import PageHero from '../components/ui/PageHero'
import Process from '../components/sections/Process'
import FinalCTA from '../components/sections/FinalCTA'



export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        title="A Clear Process."
        highlight="No Surprises."
        subtitle="Six defined phases, working demos every two weeks, and direct access to the team building your product."
      />
      <Process showHeading={false} />
      <FinalCTA />
    </>
  )
}

