import {
  Plus,
  Search,
  Pencil,
  PackageOpen,
} from 'lucide-react';

import type { Product } from '../../types/product';

import './ProducerProducts.css';

interface MyProductsProps {
  products: Product[];
  onPublish: () => void;
  onEdit: (product: Product) => void;
}

const currencyFormatter = new Intl.NumberFormat(
  'es-CO',
  {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }
);

export default function MyProducts({
  products,
  onPublish,
  onEdit,
}: MyProductsProps) {
  return (
    <section>
      <header className="panel-page-header">
        <div>
          <span className="panel-eyebrow">
            Mi catálogo
          </span>

          <h1 className="panel-title">
            Mis productos
          </h1>

          <p className="panel-description">
            Consulta y administra de forma sencilla
            lo que has publicado.
          </p>
        </div>

        <button
          type="button"
          className="panel-primary-button"
          onClick={onPublish}
        >
          Publicar producto
          <Plus size={22} aria-hidden="true" />
        </button>
      </header>

      {products.length === 0 ? (
        <div className="my-products-empty">
          <div className="panel-empty">
            <PackageOpen size={44} aria-hidden="true" />

            <strong>Aún no tienes productos</strong>

            <p>
              Publica tu primera cosecha para que
              los consumidores puedan conocerla.
            </p>

            <button
              type="button"
              className="panel-primary-button"
              onClick={onPublish}
            >
              Publicar producto
              <Plus size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div className="my-products-list">
          {products.map((product) => (
            <article
              className="my-product-card"
              key={product.id}
            >
              <div className="my-product-identity">
                <img
                  className="my-product-image"
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                />

                <div className="my-product-info">
                  <span className="my-product-category">
                    {product.category}
                  </span>

                  <h2>{product.name}</h2>

                  <span className="my-product-label">
                    Publicado
                  </span>
                </div>
              </div>

              <div className="my-product-price">
                <span>Precio</span>

                <strong>
                  {currencyFormatter.format(product.price)}
                  {' / kg'}
                </strong>
              </div>

              <div className="my-product-availability">
                <span>Disponibilidad</span>

                <strong
                  className={`my-product-status ${
                    product.availableQuantity > 0
                      ? 'my-product-status--available'
                      : 'my-product-status--unavailable'
                  }`}
                >
                  <span className="my-product-status-dot" />

                  {product.availableQuantity > 0
                    ? 'Disponible hoy'
                    : 'No disponible'}
                </strong>
              </div>

              <div className="my-product-actions">
                <a
                  href={`#producto/${product.id}`}
                  className="my-product-action"
                  aria-label={`Ver ${product.name}`}
                  title="Ver producto"
                >
                  <Search size={20} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  className="my-product-action"
                  onClick={() => onEdit(product)}
                  aria-label={`Editar ${product.name}`}
                  title="Editar producto"
                >
                  <Pencil size={20} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}