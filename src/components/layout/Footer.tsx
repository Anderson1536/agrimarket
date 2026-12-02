
import { Leaf } from 'lucide-react';
import './Footer.css';

const currentYear = new Date().getFullYear();

export default function Footer() {


    return (
        <footer className="site-footer">
            <div className="footer-container">

                <div className="footer-main">

                    {/* Identidad de AgriMarket */}

                    <div className="footer-brand">

                        <a
                            href="#inicio"
                            className="footer-logo"
                            aria-label="AgriMarket - Inicio"
                        >
                            <span className="footer-logo-icon">
                                <Leaf size={26} aria-hidden="true" />
                            </span>

                            <span className="footer-logo-text">
                                Agri<span>Market</span>
                            </span>
                        </a>

                        <p className="footer-description">
                            Productos frescos, relaciones cercanas
                            y apoyo al campo colombiano.
                        </p>

                    </div>

                    {/* Enlaces de exploración */}

                    <nav
                        className="footer-column"
                        aria-label="Explorar productos"
                    >
                        <h3>Explora</h3>

                        <a href="#productos">Productos</a>
                        <a href="#categorias">Categorías</a>
                    </nav>

                    {/* Enlaces para productores */}

                    <nav
                        className="footer-column"
                        aria-label="Acceso para productores"
                    >
                        <h3>Productores</h3>

                        <a href="#login">Iniciar sesión</a>
                        <a href="#registro">Crear cuenta</a>
                    </nav>

                    {/* Información del proyecto */}

                    <div className="footer-column">
                        <h3>AgriMarket</h3>

                        <span>PMV académico</span>
                        <span>Diseñado en Colombia</span>
                    </div>

                </div>

                {/* Información inferior */}

                <div className="footer-bottom">
                    <p>
                        © {currentYear} AgriMarket · Conectamos
                        el campo con tu mesa
                    </p>
                </div>

            </div>
        </footer>
    );
}
