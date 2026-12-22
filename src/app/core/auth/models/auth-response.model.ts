export interface AuthResponse {
    id:number,
    name:string,
    username:string,
    roles:{
        id:number,
        name:string
    }[]
}