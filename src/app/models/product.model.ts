export interface Product {
    id: number;
    category: string;
    name: string;
    price: number;
    minimumQuantity: number;
    discountRange: number;
}

export interface ProductCreate {
    category: string;
    name: string;
    price: number;
    minimumQuantity: number;
    discountRange: number;
}