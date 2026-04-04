import Navbar from '../Components/Navbar'
import Hero from '../Components/Hero'
import Services from '../Components/Services'
import Aboutus from '../Components/Aboutus'
import Projects from '../Components/Projects'
import Testimonials from '../Components/Testimonials'
import Contacts from '../Components/Contacts'
import Footer from '../Components/Footer'

function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Aboutus />
      <Services />
      <Projects />
      {/* <Testimonials /> */}
      {/* <Contacts /> */}
      <Footer />
    </div>
  )
}

export default Home