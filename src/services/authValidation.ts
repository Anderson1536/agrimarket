import type {
  LoginFormData,
  LoginFormErrors,
  RegisterFormData,
  RegisterFormErrors,
} from '../types/producer';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLoginForm(
  formData: LoginFormData
): LoginFormErrors {
  const errors: LoginFormErrors = {};

  const email = formData.email.trim();

  if (!email) {
    errors.email = 'Ingresa tu correo electrónico.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Ingresa un correo electrónico válido.';
  }

  if (!formData.password.trim()) {
    errors.password = 'Ingresa tu contraseña.';
  }

  return errors;
}

export function validateRegisterForm(
  formData: RegisterFormData
): RegisterFormErrors {
  const errors: RegisterFormErrors = {};

  const fullName = formData.fullName.trim();
  const phone = formData.phone.replace(/\s/g, '');
  const email = formData.email.trim();
  const location = formData.location.trim();

  // Nombre completo

  if (!fullName) {
    errors.fullName = 'Ingresa tu nombre completo.';
  } else if (
    fullName.length < 3 ||
    fullName.length > 100
  ) {
    errors.fullName =
      'El nombre debe tener entre 3 y 100 caracteres.';
  }

  // Teléfono

  if (!phone) {
    errors.phone = 'Ingresa tu teléfono.';
  } else if (!/^\d{10}$/.test(phone)) {
    errors.phone =
      'Ingresa un teléfono válido de 10 dígitos.';
  }

  // Correo electrónico

  if (!email) {
    errors.email = 'Ingresa tu correo electrónico.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Ingresa un correo electrónico válido.';
  }

  // Ubicación

  if (!location) {
    errors.location = 'Ingresa tu ubicación general.';
  } else if (
    location.length < 3 ||
    location.length > 150
  ) {
    errors.location =
      'La ubicación debe tener entre 3 y 150 caracteres.';
  }

  // Contraseña

  if (!formData.password.trim()) {
    errors.password = 'Ingresa una contraseña.';
  } else if (formData.password.length < 6) {
    errors.password =
      'La contraseña debe tener mínimo 6 caracteres.';
  } else if (formData.password.length > 128) {
    errors.password =
      'La contraseña no puede superar los 128 caracteres.';
  }

  // Confirmación de contraseña

  if (!formData.confirmPassword) {
    errors.confirmPassword = 'Confirma tu contraseña.';
  } else if (
    formData.password !== formData.confirmPassword
  ) {
    errors.confirmPassword =
      'Las contraseñas no coinciden.';
  }

  return errors;
}