
import { useState, useEffect } from 'react';

import Header from './components/layout/Header';
import Hero from './components/home/Hero';
import Categories from './components/home/Categories';
import FeaturedProducts from './components/home/FeaturedProducts';
import HowItWorks from './components/home/HowItWorks';
import ProducerCTA from './components/home/ProducerCTA';
import Footer from './components/layout/Footer';

import CatalogPage from './pages/catalog/CatalogPage';
import ProductDetailPage from './pages/product-detail/ProductDetailPage';
import PurchaseRequestPage from './pages/purchase-request/PurchaseRequestPage';
import RequestConfirmationPage from './pages/request-confirmation/RequestConfirmationPage';

import LoginPage from './pages/login/LoginPage';
import RegisterPage from './pages/register/RegisterPage';

import ProducerPanelPage from './pages/producer-panel/ProducerPanelPage';

import {
  getCurrentProducer,
  logoutProducer,
} from './services/authService';

import type { Producer } from './types/producer';


function App() {

  // Estado de la ruta actual
  const [route, setRoute] = useState(
    () => window.location.hash || '#inicio'
  );

  const [currentProducer, setCurrentProducer] =
    useState<Producer | null>(() => getCurrentProducer());

  const [registrationSuccess, setRegistrationSuccess] =
    useState(false);

  // Obtener la ruta principal sin parámetros
  const routePath = route.split('?')[0];


  // Identificar las rutas de detalle del producto
  const isProductDetail =
    routePath === '#producto' ||
    routePath.startsWith('#producto/');


  // Obtener el identificador del producto
  const productId = routePath.startsWith('#producto/')
    ? routePath.substring('#producto/'.length)
    : '';


  // Identificar las rutas de solicitud de compra
  const isPurchaseRequest =
    routePath === '#solicitud' ||
    routePath.startsWith('#solicitud/');


  // Obtener el identificador del producto solicitado
  const requestProductId =
    routePath.startsWith('#solicitud/')
      ? routePath.substring('#solicitud/'.length)
      : '';


  // Identificar la ruta de confirmación
  const isRequestConfirmation =
    routePath === '#solicitud-confirmada';


  // Obtener los parámetros de la ruta
  const queryIndex = route.indexOf('?');

  const queryString =
    queryIndex >= 0
      ? route.substring(queryIndex + 1)
      : '';

  const routeParams = new URLSearchParams(queryString);


  // Obtener el identificador de la solicitud
  const confirmationRequestId =
    routeParams.get('id') ?? '';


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
        ?.scrollIntoView({
          behavior: 'smooth',
        });

    } else {

      window.scrollTo(0, 0);

    }

  }, [route, routePath]);

  useEffect(() => {
    if (routePath === '#productor') {
      window.location.replace(
        currentProducer
          ? '#panel-productor'
          : '#login'
      );

      return;
    }

    if (
      routePath === '#panel-productor' &&
      !currentProducer
    ) {
      window.location.replace('#login');

      return;
    }

    if (
      currentProducer &&
      (
        routePath === '#login' ||
        routePath === '#registro'
      )
    ) {
      window.location.replace('#panel-productor');
    }
  }, [routePath, currentProducer]);

  const handleLogin = (producer: Producer) => {
    setCurrentProducer(producer);
    setRegistrationSuccess(false);

    window.location.hash = '#panel-productor';
  };

  const handleRegister = () => {
    setRegistrationSuccess(true);

    window.location.hash = '#login';
  };

  const handleLogout = () => {
    try {
      logoutProducer();

      setCurrentProducer(null);
      setRegistrationSuccess(false);

      window.location.hash = '#login';
    } catch {
      window.alert(
        'No fue posible cerrar la sesión. Inténtalo nuevamente.'
      );
    }
  };

  // Rutas independientes del mercado

  // Punto de acceso al módulo del productor

  if (routePath === '#productor') {
    return null;
  }

  // Panel del productor

  if (routePath === '#panel-productor') {
    if (!currentProducer) {
      return null;
    }

    return (
      <ProducerPanelPage
        producer={currentProducer}
        onLogout={handleLogout}
      />
    );
  }

  // Inicio de sesión

  if (routePath === '#login') {
    if (currentProducer) {
      return null;
    }

    return (
      <LoginPage
        key={route}
        onLogin={handleLogin}
        registered={registrationSuccess}
      />
    );
  }

  // Registro

  if (routePath === '#registro') {
    if (currentProducer) {
      return null;
    }

    return (
      <RegisterPage
        key={route}
        onRegister={handleRegister}
      />
    );
  }

  return (
    <>

      <Header currentRoute={route} />

      <main id="inicio">

        {routePath === '#productos' ? (

          <CatalogPage key={route} />

        ) : isProductDetail ? (

          <ProductDetailPage
            key={route}
            productId={productId}
          />

        ) : isPurchaseRequest ? (

          <PurchaseRequestPage
            key={route}
            productId={requestProductId}
          />

        ) : isRequestConfirmation ? (

          <RequestConfirmationPage
            key={route}
            requestId={confirmationRequestId}
          />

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
