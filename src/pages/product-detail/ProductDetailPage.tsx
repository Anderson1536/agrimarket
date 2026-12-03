
import {
    ArrowLeft,
    ArrowRight,
    Leaf,
    MapPin,
    PackageSearch,
} from 'lucide-react';
import { getProducts } from '../../services/productService';
import './ProductDetailPage.css';


const benefits = [
    {
        id: '01',
        title: 'Producto local',
        description: 'Compras directamente a quien cultiva.',
    },
    {
        id: '02',
        title: 'Sin pagos en línea',
        description: 'Acuerdas la compra con el productor.',
    },
    {
        id: '03',
        title: 'Contacto directo',
        description: 'Comunicación sencilla y transparente.',
    },
];


interface ProductDetailPageProps {
    productId: string;
}

export default function ProductDetailPage({
    productId,
}: ProductDetailPageProps) {

    const products = getProducts();

    // Obtener el producto seleccionado
    const product = products.find(
        (item) => String(item.id) === productId
    );

    // Validación provisional del producto

    // Manejar productos inexistentes
    if (!product) {
        return (
            <section
                className="product-detail-page"
                aria-labelledby="product-not-found-title"
            >
                <div className="product-detail-container">

                    {/* Regresar al catálogo */}
                    <a
                        href="#productos"
                        className="product-detail-back"
                    >
                        <ArrowLeft size={20} aria-hidden="true" />
                        Volver al catálogo
                    </a>

                    {/* Estado de producto inexistente */}
                    <div className="product-not-found">

                        <div
                            className="product-not-found-icon"
                            aria-hidden="true"
                        >
                            <PackageSearch size={48} />
                        </div>

                        <span className="product-not-found-eyebrow">
                            Sigue explorando
                        </span>

                        <h1
                            id="product-not-found-title"
                            className="product-not-found-title"
                        >
                            Producto no encontrado
                        </h1>

                        <p className="product-not-found-description">
                            El producto que estás buscando no existe
                            o ya no forma parte de nuestro catálogo.
                            Te invitamos a descubrir otros productos
                            de nuestros productores locales.
                        </p>

                        <a
                            href="#productos"
                            className="product-not-found-button"
                        >
                            Explorar productos

                            <ArrowRight
                                size={20}
                                aria-hidden="true"
                            />
                        </a>

                    </div>

                </div>
            </section>
        );
    }


    // Formatear el precio en pesos colombianos
    const formattedPrice = new Intl.NumberFormat(
        'es-CO',
        {
            style: 'currency',
            currency: 'COP',
            maximumFractionDigits: 0,
        }
    ).format(product.price);

    // Determinar la disponibilidad del producto
    const isAvailable = product.availableQuantity > 0;


    // Iniciar el proceso de solicitud de compra
    const handlePurchaseRequest = () => {

        if (!isAvailable) {
            return;
        }

        window.location.hash = `#solicitud/${product.id}`;

    };



    return (
        <section
            className="product-detail-page"
            aria-labelledby="product-detail-title"
        >
            <div className="product-detail-container">

                {/* Regresar al catálogo */}
                <a
                    href="#productos"
                    className="product-detail-back"
                >
                    <ArrowLeft size={20} aria-hidden="true" />
                    Volver al catálogo
                </a>

                {/* Distribución principal */}
                <div className="product-detail-grid">

                    {/* Fotografía del producto */}
                    <figure className="product-detail-figure">

                        <img
                            src={product.image}
                            alt={product.name}
                            className="product-detail-image"
                            fetchPriority="high"
                        />

                        <figcaption className="product-detail-caption">
                            Fotografía del producto
                        </figcaption>

                    </figure>

                    {/* Información del producto */}
                    <div className="product-detail-info">

                        <span className="product-detail-eyebrow">
                            {product.category}
                        </span>

                        <h1
                            id="product-detail-title"
                            className="product-detail-title"
                        >
                            {product.name}
                        </h1>

                        {/* Precio */}
                        <div className="product-detail-price">

                            <strong>{formattedPrice}</strong>

                            <span>/ kg</span>

                        </div>


                        {/* Disponibilidad del producto */}
                        <div
                            className={`product-detail-availability ${!isAvailable
                                ? 'product-detail-availability--unavailable'
                                : ''
                                }`}
                        >
                            <span
                                className="product-detail-status-dot"
                                aria-hidden="true"
                            />

                            <span>
                                {isAvailable
                                    ? 'Disponible hoy'
                                    : 'No disponible'}
                            </span>
                        </div>


                        {/* Descripción */}
                        <p className="product-detail-description">
                            {product.description}
                        </p>


                        {/* Información del productor */}
                        <div className="product-detail-producer">

                            <div
                                className="product-detail-producer-icon"
                                aria-hidden="true"
                            >
                                <Leaf size={24} />
                            </div>

                            <div className="product-detail-producer-info">

                                <span className="product-detail-producer-label">
                                    Ofrecido por
                                </span>

                                <h2 className="product-detail-producer-name">
                                    {product.producer}
                                </h2>

                                <div className="product-detail-producer-location">

                                    <MapPin size={16} aria-hidden="true" />

                                    <span>{product.location}</span>

                                </div>

                            </div>

                        </div>


                        {/* Acciones del consumidor */}
                        <div className="product-detail-actions">

                            <button
                                type="button"
                                className="product-detail-purchase-button"
                                onClick={handlePurchaseRequest}
                                disabled={!isAvailable}
                                aria-describedby="product-detail-purchase-note"
                            >
                                Solicitar compra

                                <ArrowRight size={22} aria-hidden="true" />
                            </button>

                            <p
                                id="product-detail-purchase-note"
                                className="product-detail-purchase-note"
                            >
                                {isAvailable
                                    ? 'No realizas ningún pago. El productor se comunicará contigo para acordar los detalles.'
                                    : 'Este producto no cuenta con existencias disponibles en este momento.'}
                            </p>

                        </div>

                    </div>

                </div>


                {/* Beneficios de AgriMarket */}
                <section
                    className="product-detail-benefits"
                    aria-label="Beneficios de comprar en AgriMarket"
                >

                    {benefits.map((benefit) => (

                        <article
                            key={benefit.id}
                            className="product-detail-benefit"
                        >

                            <span
                                className="product-detail-benefit-number"
                                aria-hidden="true"
                            >
                                {benefit.id}
                            </span>

                            <h2 className="product-detail-benefit-title">
                                {benefit.title}
                            </h2>

                            <p className="product-detail-benefit-description">
                                {benefit.description}
                            </p>

                        </article>

                    ))}

                </section>


            </div>
        </section>
    );
}
