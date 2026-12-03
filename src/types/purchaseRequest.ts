
// Estados de una solicitud de compra
export type PurchaseRequestStatus =
    | 'pending'
    | 'reviewed'
    | 'accepted'
    | 'rejected';


// Datos ingresados en el formulario
export interface PurchaseRequestFormData {
    fullName: string;
    phone: string;
    quantity: string;
    observations: string;
}


// Errores de validación del formulario
export type PurchaseRequestFormErrors = Partial<
    Record<keyof PurchaseRequestFormData, string>
>;


// Información necesaria para registrar una solicitud
export interface CreatePurchaseRequestData {
    productId: number;
    productName: string;
    producer: string;
    unitPrice: number;
    fullName: string;
    phone: string;
    quantity: number;
    observations: string;
}


// Modelo completo de una solicitud de compra
export interface PurchaseRequest
    extends CreatePurchaseRequestData {
    id: string;
    createdAt: string;
    status: PurchaseRequestStatus;
}
