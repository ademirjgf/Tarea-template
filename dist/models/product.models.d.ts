export interface Product {
    id: number;
    name: string;
    description: string | null;
    current_price: number;
}
export declare const getAllProducts: () => Promise<Product[]>;
//# sourceMappingURL=product.models.d.ts.map