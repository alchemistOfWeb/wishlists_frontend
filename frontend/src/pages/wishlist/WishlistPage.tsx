import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

import {
  getItems,
  createItem,
  deleteItem,
} from "../../api/wishlistItems"

import type { WishlistItem } from "../../types/wishlistItem"

const DEFAULT_RATE = 5

const WishlistPage = () => {
  const { id } = useParams()

  const [items, setItems] = useState<
    WishlistItem[]
  >([])

  const [title, setTitle] = useState("")
  const [description, setDescription] =
    useState("")
  const [rate, setRate] =
    useState(DEFAULT_RATE)

  const loadItems = async () => {
    if (!id) return

    const res = await getItems(id)
    setItems(res.data)
  }

  useEffect(() => {
    loadItems()
  }, [id])

  const handleCreate = async () => {
    if (!id || !title.trim()) return

    await createItem(id, {
      title,
      description,
      rate,
    })

    setTitle("")
    setDescription("")
    setRate(DEFAULT_RATE)

    loadItems()
  }

  const handleDelete = async (
    itemId: number
  ) => {
    await deleteItem(itemId)
    loadItems()
  }

  return (
    <div className="container mt-4">
      <h2>Wishlist</h2>

      <div className="card mb-4">
        <div className="card-body">
          <h5>Create item</h5>

          <input
            className="form-control mb-2"
            placeholder="Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />

          <textarea
            className="form-control mb-2"
            placeholder="Description"
            value={description}
            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }
          />

          <div className="mb-2">
            <label>Rate</label>

            <input
              type="number"
              className="form-control"
              min={1}
              max={10}
              value={rate}
              onChange={(e) =>
                setRate(
                  Number(e.target.value)
                )
              }
            />
          </div>

          <button
            className="btn btn-primary"
            onClick={handleCreate}
          >
            Add item
          </button>
        </div>
      </div>

      <div className="row">
        {items.map((item) => (
          <div
            key={item.id}
            className="col-md-4 mb-3"
          >
            <div className="card">
              <div className="card-body">
                <h5>{item.title}</h5>

                <p>
                  {item.description}
                </p>

                <p>
                  Rate: {item.rate}
                </p>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    handleDelete(
                      item.id
                    )
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WishlistPage