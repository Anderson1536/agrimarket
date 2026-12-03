import type { Producer } from '../types/producer';

export const demoProducer: Producer = {
  id: 'producer-demo-001',
  fullName: 'Carlos Ramírez',
  businessName: 'Finca El Recuerdo',
  phone: '3000000000',
  email: 'productor@agrimarket.co',
  location: 'Fusagasugá, Cundinamarca',
  createdAt: '2026-01-01T00:00:00.000Z',
};

export const demoCredentials = {
  email: demoProducer.email,
  password: 'Campo123',
};