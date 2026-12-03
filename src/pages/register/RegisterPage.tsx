import { useState } from 'react';
import type { FormEvent } from 'react';

import {
  ArrowRight,
  AlertCircle,
  LoaderCircle,
} from 'lucide-react';

import AuthLayout from '../../components/layout/AuthLayout';

import {
  registerProducer,
  isEmailRegistered,
} from '../../services/authService';

import {
  validateRegisterForm,
} from '../../services/authValidation';

import type {
  RegisterFormData,
  RegisterFormErrors,
} from '../../types/producer';

import './RegisterPage.css';

interface RegisterPageProps {
  onRegister: () => void;
}

interface RegisterFieldProps {
  name: keyof RegisterFormData;
  label: string;
  placeholder: string;
  type?: 'text' | 'email' | 'tel' | 'password';
  autoComplete?: string;
  maxLength?: number;
  value: string;
  error?: string;
  disabled: boolean;
  onChange: (
    field: keyof RegisterFormData,
    value: string
  ) => void;
}

const initialFormData: RegisterFormData = {
  fullName: '',
  phone: '',
  email: '',
  location: '',
  password: '',
  confirmPassword: '',
};

function RegisterField({
  name,
  label,
  placeholder,
  type = 'text',
  autoComplete,
  maxLength,
  value,
  error,
  disabled,
  onChange,
}: RegisterFieldProps) {
  const fieldId = `register-${name}`;
  const errorId = `${fieldId}-error`;

  return (
    <div className="auth-field">
      <label htmlFor={fieldId}>
        {label}{' '}
        <span className="auth-required">*</span>
      </label>

      <input
        id={fieldId}
        name={name}
        type={type}
        className={`auth-input ${
          error ? 'auth-input--error' : ''
        }`}
        placeholder={placeholder}
        autoComplete={autoComplete}
        maxLength={maxLength}
        value={value}
        onChange={(event) =>
          onChange(name, event.target.value)
        }
        aria-invalid={!!error}
        aria-describedby={
          error ? errorId : undefined
        }
        disabled={disabled}
        required
      />

      {error && (
        <p
          id={errorId}
          className="auth-field-error"
        >
          <AlertCircle size={16} aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

export default function RegisterPage({
  onRegister,
}: RegisterPageProps) {
  const [formData, setFormData] =
    useState<RegisterFormData>(initialFormData);

  const [errors, setErrors] =
    useState<RegisterFormErrors>({});

  const [generalError, setGeneralError] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFieldChange = (
    field: keyof RegisterFormData,
    value: string
  ) => {
    setFormData((previousData) => ({
      ...previousData,
      [field]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [field]: undefined,
      ...(field === 'password'
        ? { confirmPassword: undefined }
        : {}),
    }));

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
      validateRegisterForm(formData);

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
      if (isEmailRegistered(formData.email)) {
        setErrors({
          email: 'Este correo electrónico ya está registrado.',
        });

        return;
      }

      await registerProducer(formData);

      onRegister();
    } catch {
      setGeneralError(
        'No fue posible crear la cuenta. Inténtalo nuevamente.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const sharedFieldProps = {
    disabled: isSubmitting,
    onChange: handleFieldChange,
  };

  return (
    <AuthLayout
      variant="register"
      badge="Crece con AgriMarket"
      title="Tu cosecha merece llegar más lejos."
      description="Únete a una comunidad que conecta el trabajo del campo con personas que valoran lo fresco y local."
      benefits={[
        'Publica productos fácilmente',
        'Recibe solicitudes directas',
        'Tú acuerdas cada venta',
      ]}
    >
      <div className="register-page">
        <span className="auth-eyebrow">
          Cuenta de productor
        </span>

        <h1 className="auth-title">
          Crea tu cuenta
        </h1>

        <p className="auth-description">
          Completa tus datos para comenzar.
          No toma más de dos minutos.
        </p>

        <form
          className="auth-form"
          onSubmit={handleSubmit}
          noValidate
        >
          <RegisterField
            {...sharedFieldProps}
            name="fullName"
            label="Nombre completo"
            placeholder="Ej. Carlos Ramírez"
            autoComplete="name"
            maxLength={100}
            value={formData.fullName}
            error={errors.fullName}
          />

          <div className="auth-field-row">
            <RegisterField
              {...sharedFieldProps}
              name="phone"
              label="Teléfono"
              type="tel"
              placeholder="300 123 4567"
              autoComplete="tel"
              maxLength={20}
              value={formData.phone}
              error={errors.phone}
            />

            <RegisterField
              {...sharedFieldProps}
              name="email"
              label="Correo electrónico"
              type="email"
              placeholder="correo@ejemplo.com"
              autoComplete="email"
              maxLength={254}
              value={formData.email}
              error={errors.email}
            />
          </div>

          <RegisterField
            {...sharedFieldProps}
            name="location"
            label="Ubicación general"
            placeholder="Municipio, departamento"
            maxLength={150}
            value={formData.location}
            error={errors.location}
          />

          <div className="auth-field-row">
            <RegisterField
              {...sharedFieldProps}
              name="password"
              label="Contraseña"
              type="password"
              placeholder="Mínimo 6 caracteres"
              autoComplete="new-password"
              maxLength={128}
              value={formData.password}
              error={errors.password}
            />

            <RegisterField
              {...sharedFieldProps}
              name="confirmPassword"
              label="Confirmar contraseña"
              type="password"
              placeholder="Repite tu contraseña"
              autoComplete="new-password"
              maxLength={128}
              value={formData.confirmPassword}
              error={errors.confirmPassword}
            />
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
                Creando cuenta...
                <LoaderCircle
                  size={20}
                  className="auth-loading-icon"
                  aria-hidden="true"
                />
              </>
            ) : (
              <>
                Crear cuenta
                <ArrowRight
                  size={20}
                  aria-hidden="true"
                />
              </>
            )}
          </button>

          <p className="register-privacy">
            AgriMarket es un MVP académico.
            Utiliza únicamente datos y contraseñas
            ficticias para crear tu cuenta de prueba.
          </p>
        </form>

        <div className="auth-switch">
          <span>¿Ya tienes una cuenta?</span>
          <a href="#login">Iniciar sesión</a>
        </div>
      </div>
    </AuthLayout>
  );
}