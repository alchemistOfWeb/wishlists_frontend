import client from "./client"
import type { Wishlist } from "../types/wishlist"

export const getWishlists = () =>
  client.get<Wishlist[]>("/wishlist")

export const createWishlist = (title: string) =>
  client.post("/wishlist", null, {
    params: { title },
  })

export const deleteWishlist = (id: number) =>
  client.delete(`/wishlist/${id}`)

export const getFriendWishlists = (userId: number) =>
  client.get(`/wishlist/friend/${userId}`)