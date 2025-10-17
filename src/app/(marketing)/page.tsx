import Hero from './components/Hero'
import FeatureCards from './components/FeatureCards'
import Debouches from './components/Debouches'
import Programme from './components/Programme'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import ContactStrip from './components/ContactStrip'
import Seo from './components/Seo'

export default function Home() {
    return (
        <>
            <Seo />
            <Hero />
            <FeatureCards />
            <Programme />
            <Debouches />
            <Testimonials />
            <FAQ />
            <ContactStrip />
        </>
    )
}