import Hero from '../components/sections/Hero'
import TrustBar from '../components/sections/TrustBar'
import AudienceSwitch from '../components/sections/AudienceSwitch'
import GuessVsTest from '../components/sections/GuessVsTest'
import GrowthEngine from '../components/sections/GrowthEngine'
import GrowthHowItWorks from '../components/sections/GrowthHowItWorks'
import LaunchPackages from '../components/sections/LaunchPackages'
import GrowthAddons from '../components/sections/GrowthAddons'
import GrowthRetainers from '../components/sections/GrowthRetainers'
import Testimonials from '../components/sections/Testimonials'
import FinalCTA from '../components/sections/FinalCTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <AudienceSwitch />
      <GuessVsTest />
      <GrowthEngine />
      <GrowthHowItWorks />
      <LaunchPackages />
      <GrowthAddons />
      <GrowthRetainers />
      <Testimonials />
      <FinalCTA />
    </>
  )
}
