export type Product = {
    id: number;
    name: string;
    category: string;
};


export type ShelfProduct = {
    title: string;
    products: Product[];
}