
import { useState, useEffect } from 'react';

import Header from './components/layout/Header';
import Hero from './components/home/Hero';
import Categories from './components/home/Categories';
import FeaturedProducts from './components/home/FeaturedProducts';
import HowItWorks from './components/home/HowItWorks';
import ProducerCTA from './components/home/ProducerCTA';
import Footer from './components/layout/Footer';

import CatalogPage from './pages/catalog/CatalogPage';

function App() {

  // Estado de la ruta actual
  const [route, setRoute] = useState(
    () => window.location.hash || '#inicio'
  );

  // Obtener la ruta principal sin parámetros
  const routePath = route.split('?')[0];

  // Detectar cambios en la navegación
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash || '#inicio');
    };

    window.addEventListener(
      'hashchange',
      handleHashChange
    );

    return () => {
      window.removeEventListener(
        'hashchange',
        handleHashChange
      );
    };
  }, []);

  // Controlar el desplazamiento de la página
  useEffect(() => {
    if (
      routePath === '#categorias' ||
      routePath === '#como-funciona'
    ) {
      document
        .getElementById(routePath.substring(1))
        ?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [route, routePath]);

  return (
    <>
      <Header currentRoute={route} />

      <main id="inicio">

        {routePath === '#productos' ? (
          <CatalogPage key={route} />
        ) : (
          <>
            <Hero />
            <Categories />
            <FeaturedProducts />
            <HowItWorks />
            <ProducerCTA />
          </>
        )}

      </main>

      <Footer />
    </>
  );
}

export default App;
