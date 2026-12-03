
import type {
    PurchaseRequest,
    CreatePurchaseRequestData,
} from '../types/purchaseRequest';


// Clave utilizada en localStorage
const STORAGE_KEY = 'agrimarket_purchase_requests';


// Recuperar todas las solicitudes almacenadas
export function getPurchaseRequests(): PurchaseRequest[] {

    const storedRequests = localStorage.getItem(STORAGE_KEY);

    // Si todavía no existen solicitudes
    if (storedRequests === null) {
        return [];
    }

    // Convertir la información JSON en objetos
    const parsedRequests: unknown = JSON.parse(storedRequests);

    // Comprobar la estructura general del almacenamiento
    if (!Array.isArray(parsedRequests)) {
        throw new Error(
            'El almacenamiento de solicitudes tiene un formato inválido.'
        );
    }

    return parsedRequests as PurchaseRequest[];

}


// Registrar una nueva solicitud
export function createPurchaseRequest(
    requestData: CreatePurchaseRequestData
): PurchaseRequest {

    // Recuperar las solicitudes existentes
    const existingRequests = getPurchaseRequests();


    // Construir la nueva solicitud
    const newRequest: PurchaseRequest = {

        ...requestData,

        id: crypto.randomUUID(),

        createdAt: new Date().toISOString(),

        status: 'pending',

    };


    // Agregar la nueva solicitud al listado
    const updatedRequests = [
        ...existingRequests,
        newRequest,
    ];


    // Guardar el listado actualizado
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedRequests)
    );


    // Retornar la solicitud registrada
    return newRequest;

}


// Consultar una solicitud por su identificador
export function getPurchaseRequestById(
    requestId: string
): PurchaseRequest | undefined {

    return getPurchaseRequests().find(
        (request) => request.id === requestId
    );

}


// Consultar las solicitudes de un productor
export function getPurchaseRequestsByProducer(
    producer: string
): PurchaseRequest[] {

    return getPurchaseRequests().filter(
        (request) => request.producer === producer
    );

}

export function markPurchaseRequestAsReviewed(
    requestId: string,
    producerProductIds: number[]
): PurchaseRequest {
    const requests = getPurchaseRequests();

    const request = requests.find(
        (item) => item.id === requestId
    );

    if (
        !request ||
        !producerProductIds.includes(request.productId)
    ) {
        throw new Error(
            'No puedes modificar esta solicitud.'
        );
    }

    const updatedRequest: PurchaseRequest = {
        ...request,
        status: 'reviewed',
    };

    const updatedRequests = requests.map((item) =>
        item.id === requestId ? updatedRequest : item
    );

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedRequests)
    );

    return updatedRequest;
}