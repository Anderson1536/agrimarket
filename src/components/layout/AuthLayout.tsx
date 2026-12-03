import type { ReactNode } from 'react';
import { ArrowLeft, Check, Leaf } from 'lucide-react';
import './AuthLayout.css';

interface AuthLayoutProps {
  badge: string;
  title: string;
  description: string;
  benefits: string[];
  footerText?: string;
  variant: 'login' | 'register';
  children: ReactNode;
}

export default function AuthLayout({
  badge,
  title,
  description,
  benefits,
  footerText,
  variant,
  children,
}: AuthLayoutProps) {
  return (
    <main className={`auth-layout auth-layout--${variant}`}>
      <aside className="auth-sidebar">
        <div
          className="auth-decoration"
          aria-hidden="true"
        />

        <a
          href="#inicio"
          className="auth-logo"
          aria-label="AgriMarket, volver al inicio"
        >
          <span className="auth-logo-icon">
            <Leaf size={26} aria-hidden="true" />
          </span>

          <span className="auth-logo-text">
            Agri<span>Market</span>
          </span>
        </a>

        <div className="auth-sidebar-content">
          <span className="auth-sidebar-badge">
            {badge}
          </span>

          <h2 className="auth-sidebar-title">
            {title}
          </h2>

          <p className="auth-sidebar-description">
            {description}
          </p>

          <ul className="auth-benefits">
            {benefits.map((benefit) => (
              <li key={benefit}>
                <Check size={22} aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {footerText && (
          <p className="auth-sidebar-footer">
            {footerText}
          </p>
        )}
      </aside>

      <section className="auth-main">
        <a href="#inicio" className="auth-back">
          <ArrowLeft size={20} aria-hidden="true" />
          Volver al inicio
        </a>

        <div className="auth-main-content">
          {children}
        </div>
      </section>
    </main>
  );
}