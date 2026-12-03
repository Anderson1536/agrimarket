import {
  demoProducer,
  demoCredentials,
} from '../data/producers';

import type {
  Producer,
  ProducerAccount,
  ProducerSession,
  RegisterFormData,
  LoginFormData,
} from '../types/producer';

const PRODUCERS_KEY = 'agrimarket_producers';
const SESSION_KEY = 'agrimarket_session';

// Normalización del correo electrónico

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

// Conversión de bytes a texto hexadecimal

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

// Generación de un salt aleatorio

function generateSalt(): string {
  const bytes = crypto.getRandomValues(
    new Uint8Array(16)
  );

  return toHex(bytes);
}

// Derivación criptográfica de la contraseña

async function hashPassword(
  password: string,
  salt: string
): Promise<string> {
  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );

  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: encoder.encode(salt),
      iterations: 600000,
      hash: 'SHA-256',
    },
    key,
    256
  );

  return toHex(new Uint8Array(derivedBits));
}

// Comprobación de la estructura de una cuenta

function isProducerAccount(
  value: unknown
): value is ProducerAccount {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const account = value as Record<string, unknown>;

  const requiredFields = [
    'id',
    'fullName',
    'businessName',
    'phone',
    'email',
    'location',
    'createdAt',
    'passwordHash',
    'passwordSalt',
  ];

  return requiredFields.every(
    (field) => typeof account[field] === 'string'
  );
}

// Consultar cuentas registradas

function getStoredAccounts(): ProducerAccount[] {
  const storedData = localStorage.getItem(
    PRODUCERS_KEY
  );

  if (!storedData) {
    return [];
  }

  const parsedData: unknown = JSON.parse(storedData);

  if (
    !Array.isArray(parsedData) ||
    !parsedData.every(isProducerAccount)
  ) {
    throw new Error(
      'No fue posible leer las cuentas almacenadas.'
    );
  }

  return parsedData;
}

// Obtener únicamente los datos públicos del perfil

function toProducer(
  account: ProducerAccount
): Producer {
  return {
    id: account.id,
    fullName: account.fullName,
    businessName: account.businessName,
    phone: account.phone,
    email: account.email,
    location: account.location,
    createdAt: account.createdAt,
  };
}

// Consultar productores disponibles

export function getProducers(): Producer[] {
  return [
    { ...demoProducer },
    ...getStoredAccounts().map(toProducer),
  ];
}

// Verificar si un correo ya está registrado

export function isEmailRegistered(
  email: string
): boolean {
  const normalizedEmail = normalizeEmail(email);

  return getProducers().some(
    (producer) =>
      normalizeEmail(producer.email) ===
      normalizedEmail
  );
}

// Registrar una nueva cuenta

export async function registerProducer(
  formData: RegisterFormData
): Promise<Producer> {
  const email = normalizeEmail(formData.email);

  if (isEmailRegistered(email)) {
    throw new Error(
      'Este correo electrónico ya está registrado.'
    );
  }

  const passwordSalt = generateSalt();

  const passwordHash = await hashPassword(
    formData.password,
    passwordSalt
  );

  const accounts = getStoredAccounts();

  // Comprobación adicional antes de guardar

  if (
    email === normalizeEmail(demoProducer.email) ||
    accounts.some(
      (account) =>
        normalizeEmail(account.email) === email
    )
  ) {
    throw new Error(
      'Este correo electrónico ya está registrado.'
    );
  }

  const newAccount: ProducerAccount = {
    id: crypto.randomUUID(),
    fullName: formData.fullName.trim(),
    businessName: formData.fullName.trim(),
    phone: formData.phone.replace(/\s/g, ''),
    email,
    location: formData.location.trim(),
    createdAt: new Date().toISOString(),
    passwordHash,
    passwordSalt,
  };

  localStorage.setItem(
    PRODUCERS_KEY,
    JSON.stringify([...accounts, newAccount])
  );

  return toProducer(newAccount);
}

// Crear una sesión simulada

function createSession(producerId: string): void {
  const session: ProducerSession = {
    producerId,
    startedAt: new Date().toISOString(),
  };

  sessionStorage.setItem(
    SESSION_KEY,
    JSON.stringify(session)
  );
}

// Iniciar sesión

export async function loginProducer(
  formData: LoginFormData
): Promise<Producer | null> {
  const email = normalizeEmail(formData.email);

  // Cuenta predeterminada de demostración

  if (email === normalizeEmail(demoCredentials.email)) {
    if (formData.password !== demoCredentials.password) {
      return null;
    }

    createSession(demoProducer.id);

    return { ...demoProducer };
  }

  // Cuentas registradas localmente

  const account = getStoredAccounts().find(
    (producer) =>
      normalizeEmail(producer.email) === email
  );

  if (!account) {
    return null;
  }

  const passwordHash = await hashPassword(
    formData.password,
    account.passwordSalt
  );

  if (passwordHash !== account.passwordHash) {
    return null;
  }

  createSession(account.id);

  return toProducer(account);
}

// Consultar la sesión activa

export function getCurrentProducer(): Producer | null {
  try {
    const storedSession = sessionStorage.getItem(
      SESSION_KEY
    );

    if (!storedSession) {
      return null;
    }

    const session: unknown = JSON.parse(storedSession);

    if (
      !session ||
      typeof session !== 'object' ||
      !('producerId' in session) ||
      typeof session.producerId !== 'string'
    ) {
      return null;
    }

    if (session.producerId === demoProducer.id) {
      return { ...demoProducer };
    }

    const account = getStoredAccounts().find(
      (producer) => producer.id === session.producerId
    );

    return account ? toProducer(account) : null;
  } catch {
    return null;
  }
}

// Cerrar sesión

export function logoutProducer(): void {
  sessionStorage.removeItem(SESSION_KEY);
}