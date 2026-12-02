
import Header from './components/layout/Header'
import Hero from './components/home/Hero'
import Categories from './components/home/Categories';
import FeaturedProducts from './components/home/FeaturedProducts';
import HowItWorks from './components/home/HowItWorks';
import ProducerCTA from './components/home/ProducerCTA';
import Footer from './components/layout/Footer';

function App() {
  return (
    <>
      <Header />

      <main id="inicio">
        <Hero />
        <Categories />
        <FeaturedProducts />
        <HowItWorks />
        <ProducerCTA />
      </main>

      <Footer />
    </>
  )
}

export default App
