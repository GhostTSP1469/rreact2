import Header from '../components/layout/Header.jsx'
import Footer from '../components/layout/Footer.jsx'
import Hero from '../components/sections/Hero.jsx'
import Success from '../components/sections/Success.jsx'
import Software from '../components/sections/Software.jsx'
import About from '../components/sections/About.jsx'
import Features from '../components/sections/Features.jsx'
import Testimonials from '../components/sections/Testimonials.jsx'
import News from '../components/sections/News.jsx'

export default function Home() {
  return (
    <div>
      <Header />
      <Hero />
      <Success />
      <Software />
      <About />
      <Features />
      <Testimonials />
      <News />
      <Footer />
    </div>
  )
}
