import { useState } from 'react';

import {
  Phone,
  Check,
  Inbox,
} from 'lucide-react';

import type {
  PurchaseRequest,
} from '../../types/purchaseRequest';

import './ProducerRequests.css';

interface ProducerRequestsProps {
  requests: PurchaseRequest[];
  onReview: (requestId: string) => void;
}

type RequestFilter =
  | 'all'
  | 'pending'
  | 'reviewed';

const filters: {
  value: RequestFilter;
  label: string;
}[] = [
  { value: 'all', label: 'Todas' },
  { value: 'pending', label: 'Nuevas' },
  { value: 'reviewed', label: 'Revisadas' },
];

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase();
}

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Fecha no disponible';
  }

  return new Intl.DateTimeFormat('es-CO', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

function formatPhone(phone: string): string {
  return phone.replace(
    /^(\d{3})(\d{3})(\d{4})$/,
    '$1 $2 $3'
  );
}

export default function ProducerRequests({
  requests,
  onReview,
}: ProducerRequestsProps) {
  const [activeFilter, setActiveFilter] =
    useState<RequestFilter>('all');

  const [error, setError] = useState('');

  const filteredRequests = requests
    .filter((request) => {
      if (activeFilter === 'pending') {
        return request.status === 'pending';
      }

      if (activeFilter === 'reviewed') {
        return request.status !== 'pending';
      }

      return true;
    })
    .sort(
      (first, second) =>
        new Date(second.createdAt).getTime() -
        new Date(first.createdAt).getTime()
    );

  const handleReview = (requestId: string) => {
    setError('');

    try {
      onReview(requestId);
    } catch {
      setError(
        'No fue posible actualizar la solicitud. ' +
        'Inténtalo nuevamente.'
      );
    }
  };

  return (
    <section className="producer-requests-page">
      <header className="panel-page-header">
        <div>
          <span className="panel-eyebrow">
            Interés en tus productos
          </span>

          <h1 className="panel-title">
            Solicitudes recibidas
          </h1>

          <p className="panel-description">
            Consulta los datos de quienes quieren
            comprar tus productos.
          </p>
        </div>
      </header>

      <div
        className="producer-request-filters"
        aria-label="Filtrar solicitudes"
      >
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={`producer-request-filter ${
              activeFilter === filter.value
                ? 'producer-request-filter--active'
                : ''
            }`}
            aria-pressed={
              activeFilter === filter.value
            }
            onClick={() => setActiveFilter(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {error && (
        <p
          className="producer-request-error"
          role="alert"
        >
          {error}
        </p>
      )}

      {filteredRequests.length === 0 ? (
        <div className="producer-requests-empty">
          <span className="producer-requests-empty-icon">
            <Inbox size={36} aria-hidden="true" />
          </span>

          <h2>
            {activeFilter === 'pending'
              ? 'No tienes solicitudes nuevas'
              : activeFilter === 'reviewed'
                ? 'No tienes solicitudes revisadas'
                : 'Aún no tienes solicitudes'}
          </h2>

          <p>
            {activeFilter === 'all'
              ? 'Cuando un consumidor solicite uno de tus productos, podrás consultar sus datos aquí.'
              : 'Las solicitudes que correspondan a este estado aparecerán aquí.'}
          </p>
        </div>
      ) : (
        <div className="producer-requests-grid">
          {filteredRequests.map((request) => {
            const isNew =
              request.status === 'pending';

            return (
              <article
                className="producer-request-card"
                key={request.id}
              >
                <header className="producer-request-header">
                  <div className="producer-request-person">
                    <span
                      className="producer-request-avatar"
                      aria-hidden="true"
                    >
                      {getInitials(request.fullName)}
                    </span>

                    <div>
                      <span className="producer-request-label">
                        Solicitud de
                      </span>

                      <h2>{request.fullName}</h2>
                    </div>
                  </div>

                  <span
                    className={`producer-request-status ${
                      isNew
                        ? 'producer-request-status--new'
                        : 'producer-request-status--reviewed'
                    }`}
                  >
                    <span
                      className="producer-request-dot"
                      aria-hidden="true"
                    />

                    {isNew ? 'Nueva' : 'Revisada'}
                  </span>
                </header>

                <div className="producer-request-details">
                  <div>
                    <span>Producto</span>
                    <strong>
                      {request.productName}
                    </strong>
                  </div>

                  <div>
                    <span>Cantidad</span>
                    <strong>
                      {request.quantity} kg
                    </strong>
                  </div>

                  <div>
                    <span>Fecha</span>
                    <strong>
                      {formatDate(request.createdAt)}
                    </strong>
                  </div>
                </div>

                <div className="producer-request-contact">
                  <Phone size={22} aria-hidden="true" />

                  <div>
                    <span>Teléfono de contacto</span>

                    <strong>
                      {formatPhone(request.phone)}
                    </strong>
                  </div>
                </div>

                {request.observations.trim() && (
                  <p className="producer-request-observations">
                    “{request.observations}”
                  </p>
                )}

                <footer className="producer-request-actions">
                  {isNew ? (
                    <button
                      type="button"
                      className="producer-request-review"
                      onClick={() =>
                        handleReview(request.id)
                      }
                    >
                      <Check size={18} aria-hidden="true" />
                      Marcar como revisada
                    </button>
                  ) : (
                    <span className="producer-request-reviewed">
                      <Check size={18} aria-hidden="true" />
                      Solicitud revisada
                    </span>
                  )}
                </footer>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}