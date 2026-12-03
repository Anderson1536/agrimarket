
import { useState } from 'react';
import {
    ChevronRight,
    Search,
    X,
    SearchX,
    RotateCcw,
    ArrowDownUp
} from 'lucide-react';

import ProductCard from '../../components/products/ProductCard';
import { getProducts } from '../../services/productService';
import type { ProductCategory } from '../../types/product';
import './CatalogPage.css';

// Tipo de dato para el filtro de categorías
type CategoryFilter = 'Todos' | ProductCategory;

// Tipo de ordenamiento
type SortOption =
    | 'default'
    | 'price-asc'
    | 'price-desc'
    | 'name-asc'
    | 'name-desc';

// Opciones de ordenamiento disponibles
const sortOptions: {
    value: SortOption;
    label: string;
}[] = [
        {
            value: 'default',
            label: 'Predeterminado'
        },
        {
            value: 'price-asc',
            label: 'Precio: menor a mayor'
        },
        {
            value: 'price-desc',
            label: 'Precio: mayor a menor'
        },
        {
            value: 'name-asc',
            label: 'Nombre: A a Z'
        },
        {
            value: 'name-desc',
            label: 'Nombre: Z a A'
        }
    ];

// Categorías disponibles
const categories: CategoryFilter[] = [
    'Todos',
    'Frutas',
    'Verduras',
    'Tubérculos',
    'Hortalizas'
];

// Normalizar el texto para facilitar las búsquedas
function normalizeText(text: string): string {
    return text
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}


// Obtener los parámetros de navegación del catálogo
function getCatalogParams(): URLSearchParams {

    const hash = window.location.hash;

    const queryIndex = hash.indexOf('?');

    const queryString =
        queryIndex >= 0
            ? hash.substring(queryIndex + 1)
            : '';

    return new URLSearchParams(queryString);
}


// Obtener y validar la categoría inicial
function getInitialCategory(): CategoryFilter {

    const categoryParam =
        getCatalogParams().get('categoria');

    const validCategory = categories.find(
        (category) =>
            normalizeText(category) ===
            normalizeText(categoryParam ?? '')
    );

    return validCategory ?? 'Todos';
}

export default function CatalogPage() {

    const products = getProducts();

    // Estado de la búsqueda
    const [searchTerm, setSearchTerm] = useState<string>(
        () => getCatalogParams().get('buscar') ?? ''
    );

    // Estado de la categoría seleccionada
    const [selectedCategory, setSelectedCategory] =
        useState<CategoryFilter>(
            () => getInitialCategory()
        );

    // Estado del ordenamiento
    const [sortBy, setSortBy] =
        useState<SortOption>('default');


    // Normalizar el término ingresado
    const normalizedSearch = normalizeText(searchTerm);

    // Filtrar los productos
    const filteredProducts = products.filter((product) => {

        const searchableText = normalizeText(
            `${product.name} ${product.category} ${product.producer} ${product.location}`
        );

        // Comprobar coincidencia con la búsqueda
        const matchesSearch =
            searchableText.includes(normalizedSearch);

        // Comprobar coincidencia con la categoría
        const matchesCategory =
            selectedCategory === 'Todos' ||
            product.category === selectedCategory;

        // Aplicar ambas condiciones
        return matchesSearch && matchesCategory;
    });


    // Ordenar los productos filtrados
    const sortedProducts = [...filteredProducts].sort((a, b) => {

        switch (sortBy) {

            case 'price-asc':
                return a.price - b.price;

            case 'price-desc':
                return b.price - a.price;

            case 'name-asc':
                return a.name.localeCompare(b.name, 'es');

            case 'name-desc':
                return b.name.localeCompare(a.name, 'es');

            default:
                return 0;
        }
    });


    // Limpiar únicamente la búsqueda
    const clearSearch = () => {
        setSearchTerm('');
    };

    // Restablecer todos los filtros
    // Restablecer todos los filtros
    const clearFilters = () => {
        setSearchTerm('');
        setSelectedCategory('Todos');
        setSortBy('default');
    };

    // Comprobar si existen filtros activos
    const hasActiveFilters =
        searchTerm.length > 0 ||
        selectedCategory !== 'Todos' ||
        sortBy !== 'default';

    return (
        <section
            className="catalog-page"
            aria-labelledby="catalog-title"
        >
            <div className="catalog-container">

                {/* Ruta de navegación */}

                <nav
                    className="catalog-breadcrumb"
                    aria-label="Ruta de navegación"
                >
                    <a href="#inicio">Inicio</a>

                    <ChevronRight
                        size={16}
                        aria-hidden="true"
                    />

                    <span aria-current="page">
                        Productos
                    </span>
                </nav>

                {/* Encabezado del catálogo */}

                <div className="catalog-header">

                    <span className="catalog-eyebrow">
                        Directo del campo
                    </span>

                    <h1
                        className="catalog-title"
                        id="catalog-title"
                    >
                        Explora nuestros productos
                    </h1>

                    <p className="catalog-description">
                        Descubre productos agrícolas y conecta
                        directamente con productores locales.
                    </p>

                </div>

                {/* Controles del catálogo */}

                <div className="catalog-controls">

                    {/* Buscador de productos */}

                    <div className="catalog-search" role="search">

                        <Search
                            size={22}
                            className="catalog-search-icon"
                            aria-hidden="true"
                        />

                        <input
                            type="search"
                            className="catalog-search-input"
                            placeholder="Buscar productos, productores..."
                            aria-label="Buscar productos"
                            value={searchTerm}
                            onChange={(event) =>
                                setSearchTerm(event.target.value)
                            }
                        />

                        {searchTerm.length > 0 && (
                            <button
                                type="button"
                                className="catalog-search-clear"
                                aria-label="Limpiar búsqueda"
                                onClick={clearSearch}
                            >
                                <X size={20} aria-hidden="true" />
                            </button>
                        )}

                    </div>

                    {/* Filtros por categorías */}

                    <div className="catalog-filters">

                        <h2
                            className="catalog-filters-title"
                            id="catalog-filters-title"
                        >
                            Categorías
                        </h2>

                        <div
                            className="catalog-category-list"
                            role="group"
                            aria-labelledby="catalog-filters-title"
                        >

                            {categories.map((category) => (

                                <button
                                    key={category}
                                    type="button"
                                    className={`catalog-category-button ${selectedCategory === category
                                        ? 'catalog-category-button--active'
                                        : ''
                                        }`}
                                    aria-pressed={
                                        selectedCategory === category
                                    }
                                    onClick={() =>
                                        setSelectedCategory(category)
                                    }
                                >
                                    {category}
                                </button>

                            ))}

                        </div>

                    </div>

                </div>

                {/* Listado de productos */}

                <div className="catalog-results">

                    {/* Información de resultados */}


                    <div className="catalog-results-header">

                        {/* Contador de productos */}

                        <p
                            className="catalog-results-count"
                            aria-live="polite"
                        >
                            <strong>{sortedProducts.length}</strong>
                            {' '}
                            {sortedProducts.length === 1
                                ? 'producto encontrado'
                                : 'productos encontrados'}
                        </p>

                        {/* Acciones del catálogo */}

                        <div className="catalog-results-actions">

                            {hasActiveFilters && (
                                <button
                                    type="button"
                                    className="catalog-reset-filters"
                                    onClick={clearFilters}
                                >
                                    <RotateCcw
                                        size={16}
                                        aria-hidden="true"
                                    />

                                    Limpiar filtros
                                </button>
                            )}

                            {/* Selector de ordenamiento */}

                            <div className="catalog-sort">

                                <label
                                    htmlFor="catalog-sort-select"
                                    className="catalog-sort-label"
                                >
                                    Ordenar por:
                                </label>

                                <div className="catalog-sort-control">

                                    <ArrowDownUp
                                        size={18}
                                        className="catalog-sort-icon"
                                        aria-hidden="true"
                                    />

                                    <select
                                        id="catalog-sort-select"
                                        className="catalog-sort-select"
                                        value={sortBy}
                                        onChange={(event) =>
                                            setSortBy(event.target.value as SortOption)
                                        }
                                    >
                                        {sortOptions.map((option) => (
                                            <option
                                                key={option.value}
                                                value={option.value}
                                            >
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* Resultados de la búsqueda */}

                    {sortedProducts.length > 0 ? (

                        <div className="catalog-grid">

                            {sortedProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))}

                        </div>

                    ) : (

                        <div className="catalog-empty">

                            <div className="catalog-empty-icon">
                                <SearchX
                                    size={36}
                                    aria-hidden="true"
                                />
                            </div>

                            <h2 className="catalog-empty-title">
                                No encontramos productos
                            </h2>

                            <p className="catalog-empty-description">
                                Intenta utilizar otras palabras o
                                seleccionar una categoría diferente.
                            </p>

                            <button
                                type="button"
                                className="catalog-empty-button"
                                onClick={clearFilters}
                            >
                                Limpiar filtros
                            </button>

                        </div>

                    )}

                </div>

            </div>
        </section>
    );
}
