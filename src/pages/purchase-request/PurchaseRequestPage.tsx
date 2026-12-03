
import { useState } from 'react';
import type { FormEvent } from 'react';

import {
    ArrowLeft,
    ArrowRight,
    PackageSearch,
    PackageX,
    AlertCircle,
} from 'lucide-react';

import { getProducts } from '../../services/productService';

import { createPurchaseRequest } from '../../services/purchaseRequestService';

import type {
    PurchaseRequestFormData,
    PurchaseRequestFormErrors,
    CreatePurchaseRequestData,
} from '../../types/purchaseRequest';

import './PurchaseRequestPage.css';


interface PurchaseRequestPageProps {
    productId: string;
}


// Estado inicial del formulario
const initialFormData: PurchaseRequestFormData = {
    fullName: '',
    phone: '',
    quantity: '',
    observations: '',
};


export default function PurchaseRequestPage({
    productId,
}: PurchaseRequestPageProps) {

    const products = getProducts();

    // Estado de los datos del formulario
    const [formData, setFormData] =
        useState<PurchaseRequestFormData>(initialFormData);


    // Estado de los errores de validación
    const [errors, setErrors] =
        useState<PurchaseRequestFormErrors>({});



    // Estado del proceso de registro
    const [isSubmitting, setIsSubmitting] =
        useState(false);


    // Estado de los errores de almacenamiento
    const [storageError, setStorageError] =
        useState('');



    // Obtener el producto seleccionado
    const product = products.find(
        (item) => String(item.id) === productId
    );


    // Validar que el producto exista
    if (!product) {
        return (
            <section
                className="purchase-request-page"
                aria-labelledby="purchase-request-error-title"
            >
                <div className="purchase-request-container">

                    <div className="purchase-request-error">

                        <div
                            className="purchase-request-error-icon"
                            aria-hidden="true"
                        >
                            <PackageSearch size={40} />
                        </div>

                        <h1 id="purchase-request-error-title">
                            Producto no encontrado
                        </h1>

                        <p>
                            No es posible iniciar una solicitud de
                            compra porque el producto seleccionado
                            no existe en nuestro catálogo.
                        </p>

                        <a
                            href="#productos"
                            className="purchase-request-error-button"
                        >
                            Explorar productos

                            <ArrowRight size={20} aria-hidden="true" />
                        </a>

                    </div>

                </div>
            </section>
        );
    }


    // Validar la disponibilidad del producto
    if (product.availableQuantity <= 0) {
        return (
            <section
                className="purchase-request-page"
                aria-labelledby="purchase-request-error-title"
            >
                <div className="purchase-request-container">

                    <div className="purchase-request-error">

                        <div
                            className="purchase-request-error-icon"
                            aria-hidden="true"
                        >
                            <PackageX size={40} />
                        </div>

                        <h1 id="purchase-request-error-title">
                            Producto no disponible
                        </h1>

                        <p>
                            El producto {product.name} no cuenta
                            con existencias disponibles en este
                            momento.
                        </p>

                        <a
                            href={`#producto/${product.id}`}
                            className="purchase-request-error-button"
                        >
                            <ArrowLeft size={20} aria-hidden="true" />

                            Volver al producto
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


    // Obtener las existencias del producto
    const availableQuantity = product.availableQuantity;




    // Actualizar los campos del formulario
    const handleFieldChange = (
        field: keyof PurchaseRequestFormData,
        value: string
    ) => {

        setFormData((previousData) => ({
            ...previousData,
            [field]: value,
        }));


        // Limpiar el error del campo que se está editando
        setErrors((previousErrors) => ({
            ...previousErrors,
            [field]: undefined,
        }));


        // Limpiar errores de almacenamiento anteriores
        setStorageError('');

    };


    // Validar los datos del formulario
    const validateForm = (): PurchaseRequestFormErrors => {

        const validationErrors: PurchaseRequestFormErrors = {};

        const fullName = formData.fullName.trim();

        const phone = formData.phone.replace(/\s/g, '');

        const quantityText = formData.quantity.trim();

        const quantity = Number(
            quantityText.replace(',', '.')
        );

        const observations = formData.observations.trim();


        // Validar nombre completo
        if (!fullName) {

            validationErrors.fullName =
                'Ingresa tu nombre completo.';

        } else if (
            fullName.length < 3 ||
            fullName.length > 100
        ) {

            validationErrors.fullName =
                'El nombre debe tener entre 3 y 100 caracteres.';

        }


        // Validar teléfono
        if (!phone) {

            validationErrors.phone =
                'Ingresa tu teléfono de contacto.';

        } else if (!/^\d{10}$/.test(phone)) {

            validationErrors.phone =
                'Ingresa un teléfono válido de 10 dígitos.';

        }


        // Validar cantidad solicitada
        if (!quantityText) {

            validationErrors.quantity =
                'Ingresa la cantidad que deseas solicitar.';

        } else if (
            !/^\d+(?:[.,]\d+)?$/.test(quantityText) ||
            !Number.isFinite(quantity)
        ) {

            validationErrors.quantity =
                'Ingresa una cantidad numérica válida.';

        } else if (quantity <= 0) {

            validationErrors.quantity =
                'La cantidad debe ser mayor que cero.';

        } else if (quantity > availableQuantity) {

            validationErrors.quantity =
                `La cantidad no puede superar los ${availableQuantity} kg disponibles.`;

        }


        // Validar observaciones
        if (observations.length > 500) {

            validationErrors.observations =
                'Las observaciones no pueden superar los 500 caracteres.';

        }


        return validationErrors;

    };




    // Procesar el envío del formulario
    const handleSubmit = (
        event: FormEvent<HTMLFormElement>
    ) => {

        event.preventDefault();


        // Evitar envíos repetidos durante el registro
        if (isSubmitting) {
            return;
        }


        // Limpiar mensajes anteriores
        setStorageError('');


        // Ejecutar las validaciones
        const validationErrors = validateForm();

        setErrors(validationErrors);


        // Detener el proceso si existen errores
        if (Object.keys(validationErrors).length > 0) {

            const firstInvalidField = Object.keys(
                validationErrors
            )[0];

            const fieldElement =
                event.currentTarget.elements.namedItem(
                    firstInvalidField
                );

            if (fieldElement instanceof HTMLElement) {
                fieldElement.focus();
            }

            return;

        }


        // Preparar los datos de la solicitud
        const requestData: CreatePurchaseRequestData = {

            productId: product.id,

            productName: product.name,

            producer: product.producer,

            unitPrice: product.price,

            fullName: formData.fullName.trim(),

            phone: formData.phone.replace(/\s/g, ''),

            quantity: Number(
                formData.quantity.trim().replace(',', '.')
            ),

            observations: formData.observations.trim(),

        };


        // Iniciar el proceso de registro
        setIsSubmitting(true);


        try {

            // Registrar la solicitud en localStorage
            const savedRequest =
                createPurchaseRequest(requestData);


            // Codificar el identificador de la solicitud
            const encodedRequestId =
                encodeURIComponent(savedRequest.id);


            // Redirigir a la pantalla de confirmación
            window.location.hash =
                `#solicitud-confirmada?id=${encodedRequestId}`;

        } catch {

            // Informar al usuario si ocurre un error
            setStorageError(
                'No fue posible guardar la solicitud. Intenta nuevamente.'
            );


            // Permitir un nuevo intento
            setIsSubmitting(false);

        }

    };




    return (
        <section
            className="purchase-request-page"
            aria-labelledby="purchase-request-title"
        >
            <div className="purchase-request-container">

                {/* Regresar al detalle del producto */}
                <a
                    href={`#producto/${product.id}`}
                    className="purchase-request-back"
                >
                    <ArrowLeft size={20} aria-hidden="true" />

                    Volver al producto
                </a>


                {/* Distribución principal */}
                <div className="purchase-request-grid">

                    {/* Información de la solicitud */}
                    <div className="purchase-request-info">

                        <span className="purchase-request-eyebrow">
                            Solicitud de compra
                        </span>

                        <h1
                            id="purchase-request-title"
                            className="purchase-request-title"
                        >
                            Conversemos sobre tu pedido
                        </h1>

                        <p className="purchase-request-description">
                            Déjanos tus datos para registrar tu
                            solicitud de compra y facilitar el
                            contacto con el productor.
                        </p>


                        {/* Producto seleccionado */}
                        <div className="purchase-request-product">

                            <img
                                src={product.image}
                                alt={product.name}
                                className="purchase-request-product-image"
                            />

                            <div className="purchase-request-product-info">

                                <span className="purchase-request-product-label">
                                    Producto seleccionado
                                </span>

                                <h2 className="purchase-request-product-name">
                                    {product.name}
                                </h2>

                                <span className="purchase-request-product-price">
                                    {formattedPrice} / kg
                                </span>

                            </div>

                        </div>

                    </div>


                    {/* Formulario de solicitud de compra */}
                    <div className="purchase-request-form-card">

                        <h2
                            id="purchase-request-form-title"
                            className="purchase-request-form-title"
                        >
                            Tus datos de contacto
                        </h2>

                        <p className="purchase-request-form-description">
                            Los campos marcados con * son obligatorios.
                        </p>


                        <form
                            className="purchase-request-form"
                            aria-labelledby="purchase-request-form-title"
                            onSubmit={handleSubmit}
                            noValidate
                        >

                            {/* Nombre completo */}
                            <div className="purchase-request-field">

                                <label htmlFor="request-full-name">
                                    Nombre completo

                                    <span className="purchase-request-required">
                                        {' '}*
                                    </span>
                                </label>

                                <input
                                    type="text"
                                    id="request-full-name"
                                    name="fullName"
                                    className={`purchase-request-input ${errors.fullName
                                        ? 'purchase-request-input--error'
                                        : ''
                                        }`}
                                    placeholder="Ej. Laura Martínez"
                                    autoComplete="name"
                                    maxLength={100}
                                    value={formData.fullName}
                                    onChange={(event) =>
                                        handleFieldChange(
                                            'fullName',
                                            event.target.value
                                        )
                                    }
                                    aria-invalid={!!errors.fullName}
                                    aria-describedby={
                                        errors.fullName
                                            ? 'request-full-name-error'
                                            : undefined
                                    }
                                    required
                                />

                                {errors.fullName && (
                                    <p
                                        id="request-full-name-error"
                                        className="purchase-request-field-error"
                                    >
                                        <AlertCircle
                                            size={16}
                                            aria-hidden="true"
                                        />

                                        <span>{errors.fullName}</span>
                                    </p>
                                )}

                            </div>


                            {/* Teléfono y cantidad */}
                            <div className="purchase-request-field-row">

                                {/* Teléfono de contacto */}
                                <div className="purchase-request-field">

                                    <label htmlFor="request-phone">
                                        Teléfono de contacto

                                        <span className="purchase-request-required">
                                            {' '}*
                                        </span>
                                    </label>

                                    <input
                                        type="tel"
                                        id="request-phone"
                                        name="phone"
                                        className={`purchase-request-input ${errors.phone
                                            ? 'purchase-request-input--error'
                                            : ''
                                            }`}
                                        placeholder="Ej. 300 123 4567"
                                        autoComplete="tel"
                                        value={formData.phone}
                                        onChange={(event) =>
                                            handleFieldChange(
                                                'phone',
                                                event.target.value
                                            )
                                        }
                                        aria-invalid={!!errors.phone}
                                        aria-describedby={
                                            errors.phone
                                                ? 'request-phone-error'
                                                : undefined
                                        }
                                        required
                                    />

                                    {errors.phone && (
                                        <p
                                            id="request-phone-error"
                                            className="purchase-request-field-error"
                                        >
                                            <AlertCircle
                                                size={16}
                                                aria-hidden="true"
                                            />

                                            <span>{errors.phone}</span>
                                        </p>
                                    )}

                                </div>


                                {/* Cantidad solicitada */}
                                <div className="purchase-request-field">

                                    <label htmlFor="request-quantity">
                                        Cantidad solicitada

                                        <span className="purchase-request-required">
                                            {' '}*
                                        </span>
                                    </label>

                                    <div className="purchase-request-quantity-control">

                                        <input
                                            type="text"
                                            inputMode="decimal"
                                            id="request-quantity"
                                            name="quantity"
                                            className={`purchase-request-input ${errors.quantity
                                                ? 'purchase-request-input--error'
                                                : ''
                                                }`}
                                            placeholder="Ej. 2"
                                            value={formData.quantity}
                                            onChange={(event) =>
                                                handleFieldChange(
                                                    'quantity',
                                                    event.target.value
                                                )
                                            }
                                            aria-invalid={!!errors.quantity}
                                            aria-describedby={
                                                errors.quantity
                                                    ? 'request-quantity-unit request-quantity-error'
                                                    : 'request-quantity-unit'
                                            }
                                            required
                                        />

                                        <span
                                            id="request-quantity-unit"
                                            className="purchase-request-quantity-unit"
                                        >
                                            kg
                                        </span>

                                    </div>

                                    {errors.quantity && (
                                        <p
                                            id="request-quantity-error"
                                            className="purchase-request-field-error"
                                        >
                                            <AlertCircle
                                                size={16}
                                                aria-hidden="true"
                                            />

                                            <span>{errors.quantity}</span>
                                        </p>
                                    )}

                                </div>

                            </div>


                            {/* Observaciones */}
                            <div className="purchase-request-field">

                                <label htmlFor="request-observations">
                                    Observaciones (opcional)
                                </label>

                                <textarea
                                    id="request-observations"
                                    name="observations"
                                    className={`purchase-request-textarea ${errors.observations
                                        ? 'purchase-request-input--error'
                                        : ''
                                        }`}
                                    placeholder="Cuéntale al productor si tienes alguna preferencia..."
                                    rows={4}
                                    maxLength={500}
                                    value={formData.observations}
                                    onChange={(event) =>
                                        handleFieldChange(
                                            'observations',
                                            event.target.value
                                        )
                                    }
                                    aria-invalid={!!errors.observations}
                                    aria-describedby={
                                        errors.observations
                                            ? 'request-observations-error'
                                            : undefined
                                    }
                                />

                                {errors.observations && (
                                    <p
                                        id="request-observations-error"
                                        className="purchase-request-field-error"
                                    >
                                        <AlertCircle
                                            size={16}
                                            aria-hidden="true"
                                        />

                                        <span>{errors.observations}</span>
                                    </p>
                                )}

                            </div>



                            {/* Acciones del formulario */}
                            <div className="purchase-request-form-actions">

                                <button
                                    type="submit"
                                    className="purchase-request-submit"
                                    disabled={isSubmitting}
                                >

                                    {isSubmitting
                                        ? 'Registrando solicitud...'
                                        : 'Enviar solicitud'}

                                    <ArrowRight
                                        size={20}
                                        aria-hidden="true"
                                    />

                                </button>


                                {/* Mensaje de error de almacenamiento */}
                                {storageError && (

                                    <div
                                        className="purchase-request-storage-error"
                                        role="alert"
                                    >

                                        <AlertCircle
                                            size={24}
                                            aria-hidden="true"
                                        />

                                        <div className="purchase-request-storage-error-content">

                                            <strong>
                                                No se pudo registrar la solicitud
                                            </strong>

                                            <p>{storageError}</p>

                                        </div>

                                    </div>

                                )}


                                <p className="purchase-request-privacy">
                                    Este formulario hace parte de un MVP
                                    académico. Utiliza únicamente datos ficticios.
                                </p>

                            </div>


                        </form>

                    </div>

                </div>

            </div>
        </section>
    );
}
