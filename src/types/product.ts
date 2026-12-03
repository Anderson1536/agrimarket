export type ProductCategory =
    | 'Frutas'
    | 'Verduras'
    | 'Tubérculos'
    | 'Hortalizas';

export interface Product {
    id: number;
    name: string;
    category: ProductCategory;
    price: number;
    producer: string;
    producerId?: string;
    location: string;
    description: string;
    availableQuantity: number;
    image: string;
}
