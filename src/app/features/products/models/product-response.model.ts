import { CategoryResponse } from "../../categories/models/category-response.model"

export interface ProductResponse {
    idProduct:number,
    name:string,
    price:number
    stock: number,
    reservedStock: number,
    availableStock: number,
    category: CategoryResponse
}