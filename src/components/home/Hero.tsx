
import SearchBar from '../common/SearchBar'
import { Leaf, Check } from 'lucide-react'
import heroImage from '../../assets/images/hero-vegetales.jpg'
import './Hero.css'

function Hero() {

    const handleSearch = (query: string) => {

        // Eliminar espacios innecesarios
        const searchTerm = query.trim()

        // Si la búsqueda está vacía, abrir todo el catálogo
        if (!searchTerm) {
            window.location.hash = '#productos'
            return
        }

        // Codificar el término de búsqueda
        const encodedQuery = encodeURIComponent(searchTerm)

        // Redirigir al catálogo con el término ingresado
        window.location.hash = `#productos?buscar=${encodedQuery}`
    }

    return (
        <section
            className="hero-section"
            aria-labelledby="hero-title"
        >
            <div className="hero-container">

                {/* Contenido principal */}
                <div className="hero-content">

                    <div className="hero-label">
                        <Leaf size={16} />
                        <span>
                            Fresco, local y directo del campo
                        </span>
                    </div>

                    <h1 id="hero-title" className="hero-title">
                        Del campo a tu mesa,{' '}
                        <span>sin intermediarios.</span>
                    </h1>

                    <p className="hero-description">
                        Conecta con productores agrícolas locales
                        y descubre alimentos frescos, cultivados
                        cerca de ti.
                    </p>

                    {/* Espacio para el buscador */}
                    <div className="hero-search">
                        <SearchBar onSearch={handleSearch} />
                    </div>


                    {/* Indicadores de la plataforma */}
                    <div className="hero-stats">

                        <div className="hero-stat">
                            <strong>+40</strong>
                            <span>Productores locales</span>
                        </div>

                        <div className="hero-stat">
                            <strong>100%</strong>
                            <span>Productos frescos</span>
                        </div>

                        <div className="hero-stat">
                            <strong>Compra</strong>
                            <span>Directa y cercana</span>
                        </div>

                    </div>


                </div>

                {/* Imagen principal */}
                <div className="hero-visual">

                    <img
                        src={heroImage}
                        alt="Variedad de vegetales frescos cultivados por productores agrícolas"
                        className="hero-image"
                        fetchPriority="high"
                    />

                    {/* Indicador de cosecha */}
                    <div className="hero-freshness">

                        <div
                            className="hero-freshness-icon"
                            aria-hidden="true"
                        >
                            <Check size={24} />
                        </div>

                        <div className="hero-freshness-text">
                            <strong>Cosecha reciente</strong>
                            <span>Directo del productor</span>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    )
}

export default Hero
