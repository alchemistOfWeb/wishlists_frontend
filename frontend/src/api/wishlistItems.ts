import client from "./client"
import type { WishlistItem } from "../types/wishlistItem"

export const getItems = (wishlistId: string) =>
  client.get<WishlistItem[]>(
    `/wishlist/${wishlistId}/items`
  )

export const createItem = (
  wishlistId: string,
  data: Partial<WishlistItem>
) =>
  client.post(
    `/wishlist/${wishlistId}/item`,
    data
  )


export const updateItem = (
  itemId: number,
  data: Partial<WishlistItem>
) =>
  client.patch(
    `/wishlist/item/${itemId}`,
    data
  )

export const deleteItem = (itemId: number) =>
  client.delete(`/wishlist/item/${itemId}`)

export const reserveItem = (itemId: number) =>
  client.post(
    `/wishlist/item/${itemId}/reserve`
  )

export const giftItem = (itemId: number) =>
  client.patch(
    `/wishlist/item/${itemId}/is_gifted`
  )

export const deliverItem = (itemId: number) =>
  client.patch(
    `/wishlist/item/${itemId}/is_delivering`
  )