import { ProductResponse } from "../../products/models/product-response.model"

export interface CartResponse {
    idCart: number,
    total: number,
    createdAt:string,
    cartDetails: {
        idCartDetail: number,
        product: ProductResponse,
        quantity: number,
        amount: number
    }[]
}