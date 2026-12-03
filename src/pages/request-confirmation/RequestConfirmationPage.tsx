
import { useState } from 'react';

import {
  Check,
  Phone,
  ArrowRight,
  ClipboardList,
  AlertCircle,
} from 'lucide-react';

import {
  getPurchaseRequestById,
} from '../../services/purchaseRequestService';

import type {
  PurchaseRequest,
} from '../../types/purchaseRequest';

import './RequestConfirmationPage.css';


interface RequestConfirmationPageProps {
  requestId: string;
}


interface ConfirmationState {
  request: PurchaseRequest | undefined;
  storageError: boolean;
}


// Recuperar la solicitud registrada
function loadConfirmation(
  requestId: string
): ConfirmationState {

  if (!requestId) {
    return {
      request: undefined,
      storageError: false,
    };
  }

  try {

    return {
      request: getPurchaseRequestById(requestId),
      storageError: false,
    };

  } catch {

    return {
      request: undefined,
      storageError: true,
    };

  }

}


export default function RequestConfirmationPage({
  requestId,
}: RequestConfirmationPageProps) {

  // Recuperar la solicitud al cargar la pantalla
  const [confirmation] = useState<ConfirmationState>(
    () => loadConfirmation(requestId)
  );

  const { request, storageError } = confirmation;


  // Controlar solicitudes inexistentes
  // o errores de almacenamiento
  if (!request || storageError) {

    return (
      <section
        className="request-confirmation-page"
        aria-labelledby="confirmation-error-title"
      >
        <div className="request-confirmation-container">

          <div className="request-confirmation-card">

            <div
              className="request-confirmation-error-icon"
              aria-hidden="true"
            >
              {storageError ? (
                <AlertCircle size={44} />
              ) : (
                <ClipboardList size={44} />
              )}
            </div>

            <span className="request-confirmation-eyebrow">
              Solicitud no disponible
            </span>

            <h1
              id="confirmation-error-title"
              className="request-confirmation-title"
            >
              {storageError
                ? 'No pudimos consultar la solicitud'
                : 'Solicitud no encontrada'}
            </h1>

            <p className="request-confirmation-description">

              {storageError
                ? 'Se presentó un problema al consultar el almacenamiento local. Puedes regresar al catálogo e intentarlo nuevamente.'
                : 'No encontramos una solicitud asociada a esta dirección. Puedes regresar al catálogo y seleccionar un producto.'}

            </p>

            <div className="request-confirmation-actions">

              <a
                href="#productos"
                className="request-confirmation-primary"
              >
                Seguir explorando

                <ArrowRight
                  size={22}
                  aria-hidden="true"
                />
              </a>

              <a
                href="#inicio"
                className="request-confirmation-secondary"
              >
                Volver al inicio
              </a>

            </div>

          </div>

        </div>
      </section>
    );

  }


  // Mostrar la confirmación de registro
  return (
    <section
      className="request-confirmation-page"
      aria-labelledby="confirmation-title"
    >
      <div className="request-confirmation-container">

        <div className="request-confirmation-card">

          {/* Icono de confirmación */}
          <div
            className="request-confirmation-icon"
            aria-hidden="true"
          >

            <div className="request-confirmation-icon-inner">

              <Check
                size={44}
                strokeWidth={3}
              />

            </div>

          </div>


          {/* Mensaje principal */}
          <span className="request-confirmation-eyebrow">
            Solicitud registrada
          </span>

          <h1
            id="confirmation-title"
            className="request-confirmation-title"
          >
            ¡Todo listo!
          </h1>

          <p className="request-confirmation-description">
            Tu solicitud fue registrada correctamente.
            Podrás consultarla desde el panel del productor
            en este mismo navegador.
          </p>


          {/* Información sobre el siguiente paso */}
          <div className="request-confirmation-next">

            <div
              className="request-confirmation-next-icon"
              aria-hidden="true"
            >
              <Phone size={24} />
            </div>

            <div className="request-confirmation-next-content">

              <h2>
                ¿Qué sigue?
              </h2>

              <p>
                En este MVP podrás simular la gestión
                de tu solicitud desde el panel del
                productor. No se realizará ningún
                contacto real.
              </p>

            </div>

          </div>


          {/* Opciones de navegación */}
          <div className="request-confirmation-actions">

            <a
              href="#productos"
              className="request-confirmation-primary"
            >
              Seguir explorando

              <ArrowRight
                size={22}
                aria-hidden="true"
              />
            </a>

            <a
              href="#inicio"
              className="request-confirmation-secondary"
            >
              Volver al inicio
            </a>

          </div>

        </div>

      </div>
    </section>
  );

}
