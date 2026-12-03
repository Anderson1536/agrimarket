
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from '../common/Logo'
import './Header.css'

interface HeaderProps {
  currentRoute: string
}

function Header({ currentRoute }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  // Determinar la opción activa
  const isHomeActive =
    currentRoute === '#inicio' ||
    currentRoute === '#categorias' ||
    currentRoute === '#destacados'



  const isProductsActive =
    currentRoute === '#productos' ||
    currentRoute.startsWith('#productos?') ||
    currentRoute === '#producto' ||
    currentRoute.startsWith('#producto/') ||
    currentRoute.startsWith('#producto?') ||
    currentRoute === '#solicitud' ||
    currentRoute.startsWith('#solicitud/') ||
    currentRoute.startsWith('#solicitud?') ||
    currentRoute === '#solicitud-confirmada' ||
    currentRoute.startsWith('#solicitud-confirmada?');



  const isHowItWorksActive =
    currentRoute === '#como-funciona'

  return (
    <header className="site-header">
      <div className="header-container">

        {/* Logotipo */}
        <a
          href="#inicio"
          className="header-brand"
          aria-label="AgriMarket - Inicio"
          onClick={closeMenu}
        >
          <Logo size="medium" />
        </a>

        {/* Botón del menú móvil */}
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* Navegación principal */}
        <nav
          id="main-navigation"
          className={`header-nav ${isMenuOpen ? 'header-nav--open' : ''}`}
          aria-label="Navegación principal"
        >
          <a
            href="#inicio"
            className={`header-nav-link ${isHomeActive ? 'header-nav-link--active' : ''}`}
            aria-current={currentRoute === '#inicio' ? 'page' : undefined}
            onClick={closeMenu}
          >
            Inicio
          </a>

          <a
            href="#productos"
            className={`header-nav-link ${isProductsActive ? 'header-nav-link--active' : ''}`}
            aria-current={currentRoute === '#productos' ? 'page' : undefined}
            onClick={closeMenu}
          >
            Productos
          </a>

          <a
            href="#como-funciona"
            className={`header-nav-link ${isHowItWorksActive ? 'header-nav-link--active' : ''}`}
            aria-current={isHowItWorksActive ? 'location' : undefined}
            onClick={closeMenu}
          >
            Cómo funciona
          </a>

          <span
            className="header-nav-divider"
            aria-hidden="true"
          />

          <a
            href="#productor"
            className="btn btn-secondary header-producer-button"
            onClick={closeMenu}
          >
            Soy productor
          </a>
        </nav>

      </div>
    </header>
  )
}

export default Header
