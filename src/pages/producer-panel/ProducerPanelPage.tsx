import { useState } from 'react';

import {
    Leaf,
    Box,
    Plus,
    Inbox,
    ArrowLeft,
    ArrowRight,
    LogOut,
} from 'lucide-react';

import { getProductsByProducer } from '../../services/productService';

import ProductForm from '../../components/producer/ProductForm';
import MyProducts from '../../components/producer/MyProducts';

import type { Product } from '../../types/product';
import { getPurchaseRequests } from '../../services/purchaseRequestService';

import type { Producer } from '../../types/producer';

import './ProducerPanelPage.css';

import ProducerRequests from '../../components/producer/ProducerRequests';

import {
    markPurchaseRequestAsReviewed,
} from '../../services/purchaseRequestService';

interface ProducerPanelPageProps {
    producer: Producer;
    onLogout: () => void;
}

type PanelSection =
    | 'summary'
    | 'publish'
    | 'products'
    | 'requests';

const navigation = [
    {
        id: 'summary',
        label: 'Resumen',
        icon: Box,
    },
    {
        id: 'publish',
        label: 'Publicar producto',
        icon: Plus,
    },
    {
        id: 'products',
        label: 'Mis productos',
        icon: Leaf,
    },
    {
        id: 'requests',
        label: 'Solicitudes',
        icon: Inbox,
    },
] as const;

function getInitials(name: string): string {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word.charAt(0).toUpperCase())
        .join('');
}

function formatDate(date: string): string {
    return new Intl.DateTimeFormat('es-CO', {
        day: 'numeric',
        month: 'short',
    }).format(new Date(date));
}

export default function ProducerPanelPage({
    producer,
    onLogout,
}: ProducerPanelPageProps) {
    const [activeSection, setActiveSection] =
        useState<PanelSection>('summary');

    const [requests, setRequests] = useState(() => {
        try {
            return {
                items: getPurchaseRequests(),
                error: false,
            };
        } catch {
            return {
                items: [],
                error: true,
            };
        }
    });

    const [producerProducts, setProducerProducts] =
        useState(() => getProductsByProducer(producer.id));

    const [editingProduct, setEditingProduct] =
        useState<Product | undefined>(undefined);

    const [productMessage, setProductMessage] =
        useState('');

    const firstName = producer.fullName
        .trim()
        .split(/\s+/)[0];

    const initials = getInitials(producer.fullName);

    // Productos asociados al productor actual



    const productIds = new Set(
        producerProducts.map((product) => product.id)
    );

    // Solicitudes asociadas a sus productos

    const producerRequests = requests.items
        .filter((request) =>
            productIds.has(request.productId)
        )
        .sort(
            (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
        );

    const pendingRequests = producerRequests.filter(
        (request) => request.status === 'pending'
    ).length;

    const recentRequests = producerRequests.slice(0, 3);

    const handleSectionChange = (
        section: PanelSection
    ) => {
        setActiveSection(section);

        setEditingProduct(undefined);
        setProductMessage('');

        try {
            setRequests({
                items: getPurchaseRequests(),
                error: false,
            });
        } catch {
            setRequests({
                items: [],
                error: true,
            });
        }

        window.scrollTo(0, 0);
    };

    const handleProductSaved = () => {
        setProducerProducts(
            getProductsByProducer(producer.id)
        );

        setProductMessage(
            editingProduct
                ? 'Producto actualizado correctamente.'
                : 'Producto publicado correctamente.'
        );

        setEditingProduct(undefined);
        setActiveSection('products');

        window.scrollTo(0, 0);
    };

    const handleEditProduct = (product: Product) => {
        setEditingProduct(product);
        setProductMessage('');
        setActiveSection('publish');

        window.scrollTo(0, 0);
    };

    const handleReviewRequest = (
        requestId: string
    ) => {
        const updatedRequest =
            markPurchaseRequestAsReviewed(
                requestId,
                producerProducts.map(
                    (product) => product.id
                )
            );

        setRequests((previousRequests) => ({
            ...previousRequests,
            items: previousRequests.items.map((request) =>
                request.id === requestId
                    ? updatedRequest
                    : request
            ),
        }));
    };

    return (
        <div className="producer-panel">
            {/* Menú lateral de escritorio */}

            <aside className="panel-sidebar">
                <a href="#inicio" className="panel-logo">
                    <span className="panel-logo-icon">
                        <Leaf size={26} aria-hidden="true" />
                    </span>

                    <span>
                        Agri<strong>Market</strong>
                    </span>
                </a>

                <div className="panel-profile">
                    <div className="panel-profile-avatar">
                        {initials}
                    </div>

                    <div className="panel-profile-info">
                        <strong>{producer.fullName}</strong>
                        <span>{producer.businessName}</span>
                    </div>
                </div>

                <nav
                    className="panel-navigation"
                    aria-label="Panel del productor"
                >
                    {navigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <button
                                key={item.id}
                                type="button"
                                className={`panel-nav-item ${activeSection === item.id
                                    ? 'panel-nav-item--active'
                                    : ''
                                    }`}
                                aria-current={
                                    activeSection === item.id
                                        ? 'page'
                                        : undefined
                                }
                                onClick={() =>
                                    handleSectionChange(item.id)
                                }
                            >
                                <Icon size={22} aria-hidden="true" />

                                <span>{item.label}</span>

                                {item.id === 'requests' &&
                                    pendingRequests > 0 && (
                                        <span className="panel-nav-count">
                                            {pendingRequests}
                                        </span>
                                    )}
                            </button>
                        );
                    })}
                </nav>

                <div className="panel-sidebar-footer">
                    <button
                        type="button"
                        className="panel-nav-item"
                        onClick={onLogout}
                    >
                        <LogOut size={20} aria-hidden="true" />
                        <span>Cerrar sesión</span>
                    </button>

                    <a
                        href="#inicio"
                        className="panel-nav-item"
                    >
                        <ArrowLeft size={20} aria-hidden="true" />
                        <span>Volver al mercado</span>
                    </a>
                </div>
            </aside>

            {/* Navegación móvil */}

            <header className="panel-mobile-header">
                <a href="#inicio" className="panel-logo">
                    <span className="panel-logo-icon">
                        <Leaf size={22} aria-hidden="true" />
                    </span>

                    <span>
                        Agri<strong>Market</strong>
                    </span>
                </a>

                <select
                    className="panel-mobile-select"
                    aria-label="Navegar por el panel"
                    value={activeSection}
                    onChange={(event) => {
                        const value = event.target.value;

                        if (value === 'logout') {
                            onLogout();
                        } else if (value === 'market') {
                            window.location.hash = '#inicio';
                        } else {
                            handleSectionChange(
                                value as PanelSection
                            );
                        }
                    }}
                >
                    {navigation.map((item) => (
                        <option key={item.id} value={item.id}>
                            {item.label}
                        </option>
                    ))}

                    <option value="market">
                        Volver al mercado
                    </option>

                    <option value="logout">
                        Cerrar sesión
                    </option>
                </select>
            </header>

            {/* Contenido principal */}

            <main className="panel-main">
                <div className="panel-content">

                    {productMessage && (
                        <div className="panel-product-message" role="status">
                            {productMessage}
                        </div>
                    )}

                    {requests.error && (
                        <p className="panel-data-error" role="alert">
                            No fue posible consultar las solicitudes
                            almacenadas. Intenta nuevamente.
                        </p>
                    )}

                    {activeSection === 'summary' ? (
                        <>
                            <header className="panel-page-header">
                                <div>
                                    <span className="panel-eyebrow">
                                        Panel del productor
                                    </span>

                                    <h1 className="panel-title">
                                        Hola, {firstName}
                                    </h1>

                                    <p className="panel-description">
                                        Aquí tienes un resumen de lo que
                                        está pasando con tus productos.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    className="panel-primary-button"
                                    onClick={() =>
                                        handleSectionChange('publish')
                                    }
                                >
                                    Publicar producto
                                    <Plus size={22} aria-hidden="true" />
                                </button>
                            </header>

                            {/* Indicadores */}

                            <div className="panel-stats-grid">
                                <article className="panel-stat-card">
                                    <div className="panel-stat-icon">
                                        <Leaf size={26} aria-hidden="true" />
                                    </div>

                                    <div className="panel-stat-info">
                                        <span>Productos publicados</span>

                                        <button
                                            type="button"
                                            className="panel-text-button"
                                            onClick={() =>
                                                handleSectionChange('products')
                                            }
                                        >
                                            Ver mis productos
                                            <ArrowRight
                                                size={16}
                                                aria-hidden="true"
                                            />
                                        </button>
                                    </div>

                                    <strong className="panel-stat-value">
                                        {producerProducts.length}
                                    </strong>
                                </article>

                                <article className="panel-stat-card">
                                    <div className="panel-stat-icon panel-stat-icon--yellow">
                                        <Inbox size={26} aria-hidden="true" />
                                    </div>

                                    <div className="panel-stat-info">
                                        <span>Solicitudes recibidas</span>

                                        <button
                                            type="button"
                                            className="panel-text-button"
                                            onClick={() =>
                                                handleSectionChange('requests')
                                            }
                                        >
                                            Revisar solicitudes
                                            <ArrowRight
                                                size={16}
                                                aria-hidden="true"
                                            />
                                        </button>
                                    </div>

                                    <strong className="panel-stat-value">
                                        {requests.error
                                            ? '—'
                                            : producerRequests.length}
                                    </strong>
                                </article>
                            </div>

                            {/* Solicitudes recientes */}

                            <div className="panel-summary-grid">
                                <section className="panel-recent-card">
                                    <header className="panel-card-header">
                                        <div>
                                            <h2>Solicitudes recientes</h2>

                                            <p>
                                                Personas interesadas en tus
                                                productos.
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            className="panel-text-button"
                                            onClick={() =>
                                                handleSectionChange('requests')
                                            }
                                        >
                                            Ver todas
                                        </button>
                                    </header>

                                    {requests.error ? (
                                        <div className="panel-empty">
                                            <Inbox size={36} aria-hidden="true" />

                                            <strong>
                                                Solicitudes no disponibles
                                            </strong>
                                        </div>
                                    ) : recentRequests.length > 0 ? (
                                        <div className="panel-recent-list">
                                            {recentRequests.map((request) => (
                                                <article
                                                    key={request.id}
                                                    className="panel-recent-item"
                                                >
                                                    <div className="panel-recent-avatar">
                                                        {getInitials(request.fullName)}
                                                    </div>

                                                    <div className="panel-recent-info">
                                                        <strong>
                                                            {request.fullName}
                                                        </strong>

                                                        <span>
                                                            {request.productName}
                                                            {' · '}
                                                            {request.quantity} kg
                                                        </span>
                                                    </div>

                                                    <span className="panel-recent-date">
                                                        {formatDate(request.createdAt)}
                                                    </span>

                                                    <span
                                                        className={`panel-request-status ${request.status === 'pending'
                                                            ? 'panel-request-status--new'
                                                            : 'panel-request-status--reviewed'
                                                            }`}
                                                    >
                                                        {request.status === 'pending'
                                                            ? 'Nueva'
                                                            : 'Revisada'}
                                                    </span>
                                                </article>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="panel-empty">
                                            <Inbox size={36} aria-hidden="true" />

                                            <strong>
                                                Aún no tienes solicitudes
                                            </strong>

                                            <p>
                                                Las solicitudes de tus productos
                                                aparecerán aquí.
                                            </p>
                                        </div>
                                    )}
                                </section>

                                {/* Acción rápida */}

                                <section className="panel-quick-card">
                                    <span className="panel-quick-eyebrow">
                                        Acción rápida
                                    </span>

                                    <h2>¿Tienes una nueva cosecha?</h2>

                                    <p>
                                        Publícala en pocos pasos y empieza
                                        a recibir solicitudes.
                                    </p>

                                    <button
                                        type="button"
                                        className="panel-quick-button"
                                        onClick={() =>
                                            handleSectionChange('publish')
                                        }
                                    >
                                        Publicar ahora
                                        <ArrowRight
                                            size={20}
                                            aria-hidden="true"
                                        />
                                    </button>
                                </section>
                            </div>
                        </>
                    ) : activeSection === 'publish' ? (
                        <ProductForm
                            key={editingProduct?.id ?? 'new-product'}
                            producer={producer}
                            product={editingProduct}
                            onCancel={() =>
                                handleSectionChange(
                                    editingProduct ? 'products' : 'summary'
                                )
                            }
                            onSaved={handleProductSaved}
                        />
                    ) : activeSection === 'products' ? (
                        <MyProducts
                            products={producerProducts}
                            onPublish={() => handleSectionChange('publish')}
                            onEdit={handleEditProduct}
                        />
                    ) : (
                        <ProducerRequests
                            requests={producerRequests}
                            onReview={handleReviewRequest}
                        />
                    )}
                </div>
            </main>
        </div>
    );
}