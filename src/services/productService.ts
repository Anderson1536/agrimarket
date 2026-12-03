import { products as initialProducts } from '../data/products';

import type { Product } from '../types/product';

const STORAGE_KEY = 'agrimarket.products';

type CreateProductData = Omit<Product, 'id'>;

function getStoredProducts(): Product[] {
  const storedData = localStorage.getItem(STORAGE_KEY);

  if (!storedData) {
    return [];
  }

  const parsedData: unknown = JSON.parse(storedData);

  if (!Array.isArray(parsedData)) {
    throw new Error('Los productos almacenados no son válidos.');
  }

  return parsedData as Product[];
}

export function getProducts(): Product[] {
  const storedProducts = getStoredProducts();

  const productsMap = new Map<number, Product>();

  initialProducts.forEach((product) => {
    productsMap.set(product.id, product);
  });

  storedProducts.forEach((product) => {
    productsMap.set(product.id, product);
  });

  return Array.from(productsMap.values());
}

export function getProductsByProducer(
  producerId: string
): Product[] {
  return getProducts().filter(
    (product) => product.producerId === producerId
  );
}

export function createProduct(
  data: CreateProductData
): Product {
  const storedProducts = getStoredProducts();

  const existingProducts = getProducts();

  const nextId =
    Math.max(0, ...existingProducts.map((product) => product.id)) + 1;

  const newProduct: Product = {
    ...data,
    id: nextId,
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...storedProducts, newProduct])
  );

  return newProduct;
}

export function updateProduct(
  productId: number,
  producerId: string,
  changes: Partial<
    Omit<Product, 'id' | 'producerId' | 'producer'>
  >
): Product {
  const existingProduct = getProducts().find(
    (product) => product.id === productId
  );

  if (
    !existingProduct ||
    existingProduct.producerId !== producerId
  ) {
    throw new Error('No puedes modificar este producto.');
  }

  const updatedProduct: Product = {
    ...existingProduct,
    ...changes,
  };

  const storedProducts = getStoredProducts().filter(
    (product) => product.id !== productId
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...storedProducts, updatedProduct])
  );

  return updatedProduct;
}