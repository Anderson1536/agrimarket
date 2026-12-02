
import { Search, Inbox, Phone } from 'lucide-react';
import './HowItWorks.css';

const steps = [
  {
    id: '01',
    icon: Search,
    title: 'Explora',
    description:
      'Encuentra productos frescos cerca de ti.',
  },
  {
    id: '02',
    icon: Inbox,
    title: 'Solicita',
    description:
      'Envía tu solicitud directamente al productor.',
  },
  {
    id: '03',
    icon: Phone,
    title: 'Conecta',
    description:
      'Acuerden juntos los detalles de la compra.',
  },
];

export default function HowItWorks() {
  return (
    <section
      className="how-section"
      id="como-funciona"
      aria-labelledby="how-title"
    >
      <div className="how-container">

        <div className="how-header">

          <span className="how-eyebrow">
            Así de sencillo
          </span>

          <h2 className="how-title" id="how-title">
            De manos campesinas a hogares colombianos
          </h2>

          <p className="how-description">
            Una conexión directa que beneficia a quienes
            producen y a quienes eligen alimentarse mejor.
          </p>

        </div>

        <div className="how-grid">

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                className="how-card"
                key={step.id}
              >
                <div className="how-card-header">

                  <div className="how-card-icon">
                    <Icon size={28} aria-hidden="true" />
                  </div>

                  <span className="how-card-number">
                    {step.id}
                  </span>

                </div>

                <h3 className="how-card-title">
                  {step.title}
                </h3>

                <p className="how-card-description">
                  {step.description}
                </p>

              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
}
