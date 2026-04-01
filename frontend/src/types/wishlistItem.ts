export interface WishlistItem {
  id: number
  title: string
  description?: string
  rate: number
  tags?: string[]
  expiration_date?: string

  is_reserved?: boolean
  is_gifted?: boolean
  is_delivering?: boolean
  is_archieved?: boolean
}