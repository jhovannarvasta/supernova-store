export interface OrderRequest {
    items: {
        idProduct: number,
        quantity: number
    }[]
}