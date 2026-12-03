
import { ArrowRight } from 'lucide-react';
import { getProducts } from '../../services/productService';
import ProductCard from '../products/ProductCard';
import './FeaturedProducts.css';

export default function FeaturedProducts() {
    const products = getProducts();
    const featuredProducts = products.slice(0, 4);


    return (
        <section className="featured-section" id="destacados">
            <div className="featured-container">

                <div className="featured-header">

                    <div>
                        <span className="featured-eyebrow">
                            Selección de la semana
                        </span>

                        <h2 className="featured-title">
                            Productos recién cosechados
                        </h2>
                    </div>

                    <p className="featured-description">
                        Descubre los productos disponibles de nuestros
                        productores locales.
                    </p>

                </div>

                <div className="featured-grid">
                    {featuredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>

                <div className="featured-footer">
                    <a
                        href="#productos"
                        className="featured-catalog-link"
                    >
                        Explorar todo el catálogo
                        <ArrowRight size={20} />
                    </a>
                </div>

            </div>
        </section>
    );
}
