export type CartItem = {
    id: number
    productId: number
    amount: number
}

export type Product = {
  id: number
  name:string
  brand: string
  flavor: string
  price: number
  currency: string
  weight_grams: number
  in_stock: boolean
  rating: number
  categories: string[]
  image_url: string
}