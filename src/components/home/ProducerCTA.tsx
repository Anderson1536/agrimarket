
import { ArrowRight, Leaf } from 'lucide-react';
import './ProducerCTA.css';

export default function ProducerCTA() {
  return (
    <section
      className="producer-cta-section"
      aria-labelledby="producer-cta-title"
    >
      <div className="producer-cta-container">

        <div className="producer-cta-content">

          <span className="producer-cta-eyebrow">
            Para productores del campo
          </span>

          <h2
            className="producer-cta-title"
            id="producer-cta-title"
          >
            Haz que tu cosecha llegue más lejos
          </h2>

          <p className="producer-cta-description">
            Publica tus productos y conecta con nuevos
            consumidores de manera fácil y directa.
          </p>

          <a
            href="#registro"
            className="producer-cta-button"
          >
            Crear cuenta de productor
            <ArrowRight size={22} aria-hidden="true" />
          </a>

        </div>

        <div className="producer-cta-visual">

          <div className="producer-cta-icon">
            <Leaf
              size={64}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>

          <div className="producer-cta-message">
            <strong>Más campo</strong>
            <span>Más oportunidades</span>
          </div>

        </div>

      </div>
    </section>
  );
}
