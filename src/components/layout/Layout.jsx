import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import FAQ from '../sections/FAQ'
import ScrollProgress from '../ui/ScrollProgress'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <>
      <ScrollProgress />
      <Header />
      <main id="main-content" key={pathname} className="page-enter"><Outlet /></main>
      <FAQ showHeading={pathname !== '/faq'} />
      <Footer />
    </>
  )
}
