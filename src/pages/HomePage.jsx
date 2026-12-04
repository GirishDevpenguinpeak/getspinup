import Hero from '../components/sections/Hero'
import GrowthEngine from '../components/sections/GrowthEngine'
import AudienceSwitch from '../components/sections/AudienceSwitch'
import GuessVsTest from '../components/sections/GuessVsTest'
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
      <GrowthEngine />
      <AudienceSwitch />
      <GuessVsTest />
      <GrowthHowItWorks />
      <LaunchPackages />
      <GrowthAddons />
      <GrowthRetainers />
      <Testimonials />
      <FinalCTA />
    </>
  )
}
