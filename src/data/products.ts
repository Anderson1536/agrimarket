
import type { Product } from '../types/product';

import tomateImage from '../assets/products/tomate.jpg';
import aguacateImage from '../assets/products/aguacate.jpg';
import papaImage from '../assets/products/papa.jpg';
import zanahoriaImage from '../assets/products/zanahoria.jpg';

export const products: Product[] = [
  {
    id: 1,
    name: 'Tomate chonto',
    category: 'Hortalizas',
    price: 4200,
    producer: 'Finca El Recuerdo',
    producerId: 'producer-demo-001',
    location: 'Fusagasugá, Cundinamarca',
    description:
      'Tomates frescos de excelente calidad, cultivados directamente en nuestra finca. Ideales para ensaladas, salsas y preparaciones caseras.',
    availableQuantity: 50,
    image: tomateImage,
  },
  {
    id: 2,
    name: 'Aguacate Hass',
    category: 'Frutas',
    price: 7500,
    producer: 'Cultivos La Montaña',
    location: 'Silvania, Cundinamarca',
    description:
      'Aguacates Hass de textura cremosa y sabor natural, seleccionados cuidadosamente para garantizar su calidad.',
    availableQuantity: 35,
    image: aguacateImage,
  },
  {
    id: 3,
    name: 'Papa criolla',
    category: 'Tubérculos',
    price: 5800,
    producer: 'Agro Boyacá',
    location: 'Tunja, Boyacá',
    description:
      'Papa criolla fresca, de color amarillo y sabor tradicional. Ideal para acompañar las comidas colombianas.',
    availableQuantity: 80,
    image: papaImage,
  },
  {
    id: 4,
    name: 'Zanahoria fresca',
    category: 'Verduras',
    price: 3600,
    producer: 'Huerta San José',
    location: 'Mosquera, Cundinamarca',
    description:
      'Zanahorias frescas, crujientes y seleccionadas directamente de nuestra cosecha.',
    availableQuantity: 45,
    image: zanahoriaImage,
  },
];
