import { useState } from 'react';
import type { FormEvent } from 'react';

import {
  ArrowRight,
  UserRound,
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
} from 'lucide-react';

import AuthLayout from '../../components/layout/AuthLayout';

import { demoCredentials } from '../../data/producers';

import { loginProducer } from '../../services/authService';

import {
  validateLoginForm,
} from '../../services/authValidation';

import type {
  LoginFormData,
  LoginFormErrors,
  Producer,
} from '../../types/producer';

import './LoginPage.css';

interface LoginPageProps {
  onLogin: (producer: Producer) => void;
  registered?: boolean;
}

export default function LoginPage({
  onLogin,
  registered = false,
}: LoginPageProps) {
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
  });

  const [errors, setErrors] =
    useState<LoginFormErrors>({});

  const [generalError, setGeneralError] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFieldChange = (
    field: keyof LoginFormData,
    value: string
  ) => {
    setFormData((previousData) => ({
      ...previousData,
      [field]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [field]: undefined,
    }));

    setGeneralError('');
  };

  const handleCompleteData = () => {
    setFormData({
      email: demoCredentials.email,
      password: demoCredentials.password,
    });

    setErrors({});
    setGeneralError('');
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setGeneralError('');

    const validationErrors =
      validateLoginForm(formData);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstField =
        Object.keys(validationErrors)[0];

      const fieldElement =
        event.currentTarget.elements.namedItem(firstField);

      if (fieldElement instanceof HTMLElement) {
        fieldElement.focus();
      }

      return;
    }

    setIsSubmitting(true);

    try {
      const producer = await loginProducer(formData);

      if (!producer) {
        setGeneralError(
          'El correo electrónico o la contraseña son incorrectos.'
        );

        return;
      }

      onLogin(producer);
    } catch {
      setGeneralError(
        'No fue posible iniciar sesión. Inténtalo nuevamente.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      variant="login"
      badge="Espacio del productor"
      title="Bienvenido de nuevo al campo digital."
      description="Consulta tus productos, publica una nueva cosecha y revisa las solicitudes de consumidores locales."
      benefits={[
        'Gestiona tus publicaciones',
        'Revisa nuevos contactos',
        'Conecta de forma directa',
      ]}
      footerText="Una plataforma sencilla para productores colombianos."
    >
      <div className="login-page">
        <span className="auth-eyebrow">
          Acceso de productor
        </span>

        <h1 className="auth-title">
          Inicia sesión
        </h1>

        <p className="auth-description">
          Ingresa con tu cuenta para acceder al panel
          de AgriMarket.
        </p>

        {registered && (
          <div
            className="auth-message auth-message--success"
            role="status"
          >
            <CheckCircle2 size={22} aria-hidden="true" />

            <div className="auth-message-content">
              <strong>
                Cuenta creada correctamente
              </strong>

              <p>
                Ya puedes iniciar sesión con tus
                credenciales.
              </p>
            </div>
          </div>
        )}

        <form
          className="auth-form"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="auth-field">
            <label htmlFor="login-email">
              Correo electrónico{' '}
              <span className="auth-required">*</span>
            </label>

            <input
              id="login-email"
              name="email"
              type="email"
              className={`auth-input ${
                errors.email ? 'auth-input--error' : ''
              }`}
              placeholder="correo@ejemplo.com"
              autoComplete="email"
              value={formData.email}
              onChange={(event) =>
                handleFieldChange(
                  'email',
                  event.target.value
                )
              }
              aria-invalid={!!errors.email}
              aria-describedby={
                errors.email
                  ? 'login-email-error'
                  : undefined
              }
              disabled={isSubmitting}
              required
            />

            {errors.email && (
              <p
                id="login-email-error"
                className="auth-field-error"
              >
                <AlertCircle
                  size={16}
                  aria-hidden="true"
                />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">
              Contraseña{' '}
              <span className="auth-required">*</span>
            </label>

            <input
              id="login-password"
              name="password"
              type="password"
              className={`auth-input ${
                errors.password
                  ? 'auth-input--error'
                  : ''
              }`}
              placeholder="Ingresa tu contraseña"
              autoComplete="current-password"
              value={formData.password}
              onChange={(event) =>
                handleFieldChange(
                  'password',
                  event.target.value
                )
              }
              aria-invalid={!!errors.password}
              aria-describedby={
                errors.password
                  ? 'login-password-error'
                  : undefined
              }
              disabled={isSubmitting}
              required
            />

            {errors.password && (
              <p
                id="login-password-error"
                className="auth-field-error"
              >
                <AlertCircle
                  size={16}
                  aria-hidden="true"
                />
                <span>{errors.password}</span>
              </p>
            )}
          </div>

          {generalError && (
            <div
              className="auth-message auth-message--error"
              role="alert"
            >
              <AlertCircle
                size={20}
                aria-hidden="true"
              />

              <span>{generalError}</span>
            </div>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                Iniciando sesión...
                <LoaderCircle
                  size={20}
                  className="auth-loading-icon"
                  aria-hidden="true"
                />
              </>
            ) : (
              <>
                Iniciar sesión
                <ArrowRight
                  size={20}
                  aria-hidden="true"
                />
              </>
            )}
          </button>
        </form>

        <div className="login-demo">
          <UserRound
            size={24}
            className="login-demo-icon"
            aria-hidden="true"
          />

          <div className="login-demo-content">
            <strong>Datos de prueba</strong>

            <p>
              Usa {demoCredentials.email} y la
              contraseña {demoCredentials.password}.
            </p>
          </div>

          <button
            type="button"
            className="login-demo-button"
            onClick={handleCompleteData}
            disabled={isSubmitting}
          >
            Completar datos
          </button>
        </div>

        <div className="auth-switch">
          <span>¿Aún no tienes una cuenta?</span>
          <a href="#registro">Crear cuenta</a>
        </div>
      </div>
    </AuthLayout>
  );
}