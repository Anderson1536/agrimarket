
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from '../common/Logo'
import './Header.css'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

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
            className="header-nav-link header-nav-link--active"
            onClick={closeMenu}
          >
            Inicio
          </a>

          <a
            href="#productos"
            className="header-nav-link"
            onClick={closeMenu}
          >
            Productos
          </a>

          <a
            href="#como-funciona"
            className="header-nav-link"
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
