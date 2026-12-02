
import { ArrowRight } from 'lucide-react';
import type { Product } from '../../types/product';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const isAvailable = product.availableQuantity > 0;

  const formattedPrice = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <article className="product-card">

      <div className="product-card-image">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />

        <span
          className={`product-card-badge ${
            !isAvailable ? 'unavailable' : ''
          }`}
        >
          <span className="product-status-dot" />

          {isAvailable ? 'Disponible' : 'Agotado'}
        </span>
      </div>

      <div className="product-card-body">

        <span className="product-card-category">
          {product.category}
        </span>

        <h3 className="product-card-name">
          {product.name}
        </h3>

        <p className="product-card-producer">
          {product.producer}
        </p>

        <div className="product-card-footer">

          <div className="product-card-price">
            <strong>{formattedPrice}</strong>
            <span> / kg</span>
          </div>

          <a
            href={`#producto/${product.id}`}
            className="product-card-action"
            aria-label={`Ver detalles de ${product.name}`}
          >
            <ArrowRight size={22} />
          </a>

        </div>
      </div>

    </article>
  );
}
