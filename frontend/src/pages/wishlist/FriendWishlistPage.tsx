import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

import {
  getItems,
  reserveItem,
  giftItem,
  deliverItem,
} from "../../api/wishlistItems"

import type { WishlistItem } from "../../types/wishlistItem"

import WishlistItemsGrid from "../../components/wishlist/WishlistItemsGrid"

const FriendWishlistPage = () => {
  const { id } = useParams()

  const [items, setItems] =
    useState<WishlistItem[]>([])

  const load = async () => {
    const res = await getItems(id)
    setItems(res.data)
  }

  useEffect(() => {
    load()
  }, [id])

  return (
    <div className="container mt-4">
      <h2>Вишлист друга</h2>

      <WishlistItemsGrid
        items={items}
        readonly
        onReserve={reserveItem}
        onGift={giftItem}
        onDeliver={deliverItem}
      />
    </div>
  )
}

export default FriendWishlistPage