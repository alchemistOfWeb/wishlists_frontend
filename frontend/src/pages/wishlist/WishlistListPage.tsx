import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

import {
  getWishlists,
  createWishlist,
  deleteWishlist,
} from "../../api/wishlist"

import type { Wishlist } from "../../types/wishlist"
import { ROUTES } from "../../constants/routes"

const WishlistListPage = () => {
  const [wishlists, setWishlists] = useState<Wishlist[]>([])
  const [title, setTitle] = useState("")

  const loadWishlists = async () => {
    const res = await getWishlists()
    setWishlists(res.data)
  }

  useEffect(() => {
    loadWishlists()
  }, [])

  const handleCreate = async () => {
    if (!title.trim()) return
    
    await createWishlist(title)
    setTitle("")
    loadWishlists()
  }

  const handleDelete = async (id: number) => {
    await deleteWishlist(id)
    loadWishlists()
  }

  return (
    <div className="container mt-4">
      <h2>Списки желаний</h2>

      <div className="input-group mb-3">
        <input
          className="form-control"
          placeholder="Новый список желаний"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <button
          className="btn btn-primary"
          onClick={handleCreate}
        >
          Создать
        </button>
      </div>

      <div className="list-group">
        {wishlists.map((wishlist) => (
          <div
            key={wishlist.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <Link
              to={`${ROUTES.WISHLIST}/${wishlist.id}`}
            >
              {wishlist.title}
            </Link>

            <button
              className="btn btn-sm btn-danger"
              onClick={() =>
                handleDelete(wishlist.id)
              }
            >
              Удалить
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WishlistListPage