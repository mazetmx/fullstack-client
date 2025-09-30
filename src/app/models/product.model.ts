export interface Product {
    id: number;
    category: string;
    name: string;
    price: number;
    minimumQuantity: number;
    discountRange: number;
    imageUrl: string;
}

export interface ProductCreate {
    category: string;
    name: string;
    price: number;
    minimumQuantity: number;
    discountRange: number;
    imageUrl: string;
}