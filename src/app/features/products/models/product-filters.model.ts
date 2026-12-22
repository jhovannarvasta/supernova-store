export interface ProductFilters {
    search:string | null,
    sort:string | null,
    minPrice: number | null,
    maxPrice: number | null,
    categoryIds:number[] | null
}