import { useState } from 'react';

import type {
  FormEvent,
  ChangeEvent,
} from 'react';

import {
  ArrowLeft,
  ArrowRight,
  Upload,
  ImagePlus,
} from 'lucide-react';

import type { Producer } from '../../types/producer';

import type {
  Product,
  ProductCategory,
} from '../../types/product';

import {
  createProduct,
  updateProduct,
} from '../../services/productService';

import './ProducerProducts.css';

interface ProductFormProps {
  producer: Producer;
  product?: Product;
  onCancel: () => void;
  onSaved: () => void;
}

const categories: ProductCategory[] = [
  'Frutas',
  'Verduras',
  'Tubérculos',
  'Hortalizas',
];

const fallbackImage =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg"
      width="600" height="450" viewBox="0 0 600 450">
      <rect width="600" height="450" fill="#EAF3E7"/>
      <circle cx="300" cy="190" r="75" fill="#D4E3D6"/>
      <path d="M300 245 C220 200 260 120 365 125
        C365 205 330 235 300 245Z"
        fill="#2F6B3F"/>
      <text x="300" y="330" text-anchor="middle"
        font-family="Arial" font-size="24" fill="#2F6B3F">
        AgriMarket
      </text>
    </svg>
  `);

export default function ProductForm({
  producer,
  product,
  onCancel,
  onSaved,
}: ProductFormProps) {
  const isEditing = Boolean(product);

  const [name, setName] = useState(
    product?.name ?? ''
  );

  const [category, setCategory] =
    useState<ProductCategory>(
      product?.category ?? 'Hortalizas'
    );

  const [price, setPrice] = useState(
    product ? String(product.price) : ''
  );

  const [description, setDescription] = useState(
    product?.description ?? ''
  );

  const [quantity, setQuantity] = useState(
    product ? String(product.availableQuantity) : ''
  );

  const [image, setImage] = useState(
    product?.image ?? ''
  );

  const [error, setError] = useState('');
  const [imageError, setImageError] = useState('');
  const [isLoadingImage, setIsLoadingImage] =
    useState(false);

  const handleImageChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    setImageError('');

    if (!file) return;

    if (
      !['image/jpeg', 'image/png', 'image/webp']
        .includes(file.type)
    ) {
      setImageError(
        'Selecciona una imagen JPG, PNG o WEBP.'
      );
      return;
    }

    if (file.size > 1024 * 1024) {
      setImageError(
        'La imagen no puede superar 1 MB.'
      );
      return;
    }

    setIsLoadingImage(true);

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result);
      }

      setIsLoadingImage(false);
    };

    reader.onerror = () => {
      setImageError('No fue posible cargar la imagen.');
      setIsLoadingImage(false);
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError('');

    const numericPrice = Number(price);

    const numericQuantity = Number(
      quantity.trim().replace(',', '.')
    );

    if (name.trim().length < 3) {
      setError(
        'Ingresa un nombre de al menos 3 caracteres.'
      );
      return;
    }

    if (
      !price.trim() ||
      !Number.isSafeInteger(numericPrice) ||
      numericPrice <= 0
    ) {
      setError('Ingresa un precio válido mayor que cero.');
      return;
    }

    if (description.trim().length < 10) {
      setError(
        'La descripción debe tener al menos 10 caracteres.'
      );
      return;
    }

    if (
      !quantity.trim() ||
      !/^\d+(?:[.,]\d+)?$/.test(quantity.trim()) ||
      !Number.isFinite(numericQuantity) ||
      numericQuantity < 0
    ) {
      setError('Ingresa una disponibilidad válida.');
      return;
    }

    const productData = {
      name: name.trim(),
      category,
      price: numericPrice,
      description: description.trim(),
      availableQuantity: numericQuantity,
      image: image || fallbackImage,
      location: producer.location,
    };

    try {
      if (product) {
        updateProduct(
          product.id,
          producer.id,
          productData
        );
      } else {
        createProduct({
          ...productData,
          producer: producer.businessName,
          producerId: producer.id,
        });
      }

      onSaved();
    } catch {
      setError(
        'No fue posible guardar el producto. ' +
        'Verifica el almacenamiento disponible.'
      );
    }
  };

  return (
    <section className="producer-product-form-page">
      <button
        type="button"
        className="panel-text-button product-form-back"
        onClick={onCancel}
      >
        <ArrowLeft size={20} aria-hidden="true" />

        {isEditing
          ? 'Volver a mis productos'
          : 'Volver al resumen'}
      </button>

      <header className="panel-page-header">
        <div>
          <span className="panel-eyebrow">
            {isEditing
              ? 'Gestiona tu catálogo'
              : 'Nuevo producto'}
          </span>

          <h1 className="panel-title">
            {isEditing
              ? 'Edita tu producto'
              : 'Publica tu cosecha'}
          </h1>

          <p className="panel-description">
            Agrega información clara para que los
            consumidores conozcan tu producto.
          </p>
        </div>
      </header>

      <form
        className="producer-product-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <header className="product-form-heading">
          <span className="product-form-number">
            01
          </span>

          <div>
            <h2>Información del producto</h2>

            <p>Cuéntanos qué quieres ofrecer.</p>
          </div>
        </header>

        <div className="product-form-field">
          <label htmlFor="producer-product-name">
            Nombre del producto <span>*</span>
          </label>

          <input
            id="producer-product-name"
            value={name}
            onChange={(event) =>
              setName(event.target.value)
            }
            placeholder="Ej. Plátano hartón"
            maxLength={100}
            required
          />
        </div>

        <div className="product-form-row">
          <div className="product-form-field">
            <label htmlFor="producer-product-category">
              Categoría <span>*</span>
            </label>

            <select
              id="producer-product-category"
              value={category}
              onChange={(event) =>
                setCategory(
                  event.target.value as ProductCategory
                )
              }
              required
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="product-form-field">
            <label htmlFor="producer-product-price">
              Precio por kilogramo (COP) <span>*</span>
            </label>

            <input
              id="producer-product-price"
              type="number"
              min="1"
              step="1"
              value={price}
              onChange={(event) =>
                setPrice(event.target.value)
              }
              placeholder="Ej. 4500"
              required
            />
          </div>
        </div>

        <div className="product-form-field">
          <label htmlFor="producer-product-description">
            Descripción <span>*</span>
          </label>

          <textarea
            id="producer-product-description"
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
            placeholder="Describe su origen, calidad y características..."
            rows={5}
            maxLength={1000}
            required
          />
        </div>

        <div className="product-form-field">
          <label htmlFor="producer-product-quantity">
            Disponibilidad en kg <span>*</span>
          </label>

          <input
            id="producer-product-quantity"
            inputMode="decimal"
            value={quantity}
            onChange={(event) =>
              setQuantity(event.target.value)
            }
            placeholder="Ej. 20"
            required
          />
        </div>

        <div className="product-form-upload">
          {image ? (
            <img
              className="product-form-preview"
              src={image}
              alt="Vista previa del producto"
            />
          ) : (
            <Upload size={30} aria-hidden="true" />
          )}

          <strong>
            Agrega una imagen del producto
          </strong>

          <p>
            Opcional · JPG, PNG o WEBP · Máximo 1 MB
          </p>

          <label className="product-form-upload-button">
            <ImagePlus size={18} aria-hidden="true" />

            {isLoadingImage
              ? 'Cargando...'
              : 'Seleccionar imagen'}

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              disabled={isLoadingImage}
            />
          </label>

          {image && (
            <button
              type="button"
              className="panel-text-button"
              onClick={() => setImage('')}
              disabled={isLoadingImage}
            >
              Quitar imagen
            </button>
          )}

          {imageError && (
            <p className="product-form-error" role="alert">
              {imageError}
            </p>
          )}
        </div>

        {error && (
          <p className="product-form-error" role="alert">
            {error}
          </p>
        )}

        <div className="product-form-actions">
          <button
            type="button"
            className="product-form-cancel"
            onClick={onCancel}
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="panel-primary-button"
            disabled={isLoadingImage}
          >
            {isEditing
              ? 'Guardar cambios'
              : 'Publicar producto'}

            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </form>
    </section>
  );
}