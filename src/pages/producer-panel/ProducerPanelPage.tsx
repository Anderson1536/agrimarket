import {
  Leaf,
  ArrowLeft,
  LogOut,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';

import type { Producer } from '../../types/producer';

import './ProducerPanelPage.css';

interface ProducerPanelPageProps {
  producer: Producer;
  onLogout: () => void;
}

export default function ProducerPanelPage({
  producer,
  onLogout,
}: ProducerPanelPageProps) {
  const firstName = producer.fullName
    .trim()
    .split(/\s+/)[0];

  const initials = producer.fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');

  return (
    <main className="producer-preview">
      <div className="producer-preview-container">
        <header className="producer-preview-header">
          <a
            href="#inicio"
            className="producer-preview-logo"
          >
            <span className="producer-preview-logo-icon">
              <Leaf size={26} aria-hidden="true" />
            </span>

            <span>
              Agri<strong>Market</strong>
            </span>
          </a>

          <button
            type="button"
            className="producer-preview-logout"
            onClick={onLogout}
          >
            <LogOut size={20} aria-hidden="true" />
            Cerrar sesión
          </button>
        </header>

        <section className="producer-preview-card">
          <div className="producer-preview-avatar">
            {initials}
          </div>

          <span className="producer-preview-eyebrow">
            Panel del productor
          </span>

          <h1>Bienvenido, {firstName}</h1>

          <p className="producer-preview-description">
            Has iniciado sesión correctamente
            en AgriMarket.
          </p>

          <div
            className="producer-preview-status"
            role="status"
          >
            <CheckCircle2
              size={20}
              aria-hidden="true"
            />
            Sesión simulada activa
          </div>

          <div className="producer-preview-profile">
            <h2>{producer.fullName}</h2>

            <p className="producer-preview-business">
              {producer.businessName}
            </p>

            <div className="producer-preview-detail">
              <Mail size={20} aria-hidden="true" />
              <span>{producer.email}</span>
            </div>

            <div className="producer-preview-detail">
              <Phone size={20} aria-hidden="true" />
              <span>{producer.phone}</span>
            </div>

            <div className="producer-preview-detail">
              <MapPin size={20} aria-hidden="true" />
              <span>{producer.location}</span>
            </div>
          </div>

          <p className="producer-preview-note">
            Vista provisional del panel del productor.
            Los módulos de productos y solicitudes
            se incorporarán en la siguiente fase.
          </p>

          <a
            href="#inicio"
            className="producer-preview-back"
          >
            <ArrowLeft size={20} aria-hidden="true" />
            Volver al mercado
          </a>
        </section>
      </div>
    </main>
  );
}