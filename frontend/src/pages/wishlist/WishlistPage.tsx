import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

import {
  getItems,
  createItem,
  deleteItem,
  reserveItem,
  giftItem,
  deliverItem,
  updateItem,
} from "../../api/wishlistItems"

import {
  getTags,
  createTag,
} from "../../api/tags"

import type { WishlistItem } from "../../types/wishlistItem"
import type { Tag } from "../../types/tag"

import { Typeahead } from "react-bootstrap-typeahead"

import "react-bootstrap-typeahead/css/Typeahead.css"

const DEFAULT_RATE = 5
const MIN_RATE = 1
const MAX_RATE = 10

const WishlistPage = () => {
  const { id } = useParams()

  const [items, setItems] = useState<
    WishlistItem[]
  >([])

  const [editItem, setEditItem] =
    useState<WishlistItem | null>(null)

  const [allTags, setAllTags] = useState<
    Tag[]
  >([])

  // Create form state

  const [createTitle, setCreateTitle] =
    useState("")

  const [
    createDescription,
    setCreateDescription,
  ] = useState("")

  const [createRate, setCreateRate] =
    useState(DEFAULT_RATE)

  const [
    createExpirationDate,
    setCreateExpirationDate,
  ] = useState("")

  const [createTags, setCreateTags] =
    useState<Tag[]>([])

  // Edit form state

  const [editTitle, setEditTitle] =
    useState("")

  const [editDescription, setEditDescription] =
    useState("")

  const [editRate, setEditRate] =
    useState(DEFAULT_RATE)

  const [
    editExpirationDate,
    setEditExpirationDate,
  ] = useState("")

  const [editTags, setEditTags] =
    useState<Tag[]>([])

  const loadItems = async () => {
    if (!id) return
    const res = await getItems(id)
    setItems(res.data)
  }

  const loadTags = async () => {
    const res = await getTags()
    setAllTags(res.data)
  }

  useEffect(() => {
    loadItems()
    loadTags()
  }, [id])

  const resetCreate = () => {
    setCreateTitle("")
    setCreateDescription("")
    setCreateRate(DEFAULT_RATE)
    setCreateExpirationDate("")
    setCreateTags([])
  }

  const handleCreate = async () => {
    if (!id || !createTitle.trim()) return

    await createItem(id, {
      title: createTitle,
      description: createDescription,
      rate: createRate,
      expiration_date:
        createExpirationDate || undefined,
      tags: createTags.map((t) => t.name),
    })

    resetCreate()
    loadItems()
  }

  const openEdit = (item: WishlistItem) => {
    setEditItem(item)

    setEditTitle(item.title)
    setEditDescription(item.description || "")
    setEditRate(item.rate)

    setEditExpirationDate(
      item.expiration_date || ""
    )

    setEditTags(
      item.tags?.map((t) => ({
        id: 0,
        name: t,
      })) || []
    )
  }

  const handleSave = async () => {
    if (!editItem) return

    await updateItem(editItem.id, {
      title: editTitle,
      description: editDescription,
      rate: editRate,
      expiration_date:
        editExpirationDate || undefined,
      tags: editTags.map((t) => t.name),
    })

    setEditItem(null)
    loadItems()
  }

  const handleCreateTag = async (
    name: string
  ) => {
    const res = await createTag(name)

    setAllTags([...allTags, res.data])
  }

  const handleDelete = async (
    itemId: number
  ) => {
    await deleteItem(itemId)
    loadItems()
  }

  return (
    <div className="container mt-4">
      <h2>Список желаний</h2>

      {/* Create Item */}

      <div className="card mb-4">
        <div className="card-body">
          <h5>Новое желание</h5>

          <input
            className="form-control mb-2"
            placeholder="Название"
            value={createTitle}
            onChange={(e) =>
              setCreateTitle(
                e.target.value
              )
            }
          />

          <textarea
            className="form-control mb-2"
            placeholder="Описание"
            value={createDescription}
            onChange={(e) =>
              setCreateDescription(
                e.target.value
              )
            }
          />

          <label>
            Степень желания: {createRate}
          </label>

          <input
            type="range"
            className="form-range mb-2"
            min={MIN_RATE}
            max={MAX_RATE}
            value={createRate}
            onChange={(e) =>
              setCreateRate(
                Number(
                  e.target.value
                )
              )
            }
          />

          <input
            type="date"
            className="form-control mb-2"
            value={
              createExpirationDate
            }
            onChange={(e) =>
              setCreateExpirationDate(
                e.target.value
              )
            }
          />

          <Typeahead
            id="create-tags"
            multiple
            allowNew
            options={allTags}
            labelKey="name"
            selected={createTags}
            onChange={(selected) =>
              setCreateTags(
                selected as Tag[]
              )
            }
          />

          <button
            className="btn btn-primary mt-3"
            onClick={handleCreate}
          >
            Добавить
          </button>
        </div>
      </div>

      {/* Items */}

      <div className="row">
        {items.map((item) => (
          <div
            key={item.id}
            className="col-md-4 mb-3"
          >
            <div className="card">
              <div className="card-body">
                <h5>
                  {item.title}
                </h5>

                <p>
                  {
                    item.description
                  }
                </p>

                <p>
                  Степень желания: {item.rate}
                </p>

                <div className="mb-2">
                  {item.is_reserved && (
                    <span className="badge bg-primary me-1">
                      Забронировано
                    </span>
                  )}

                  {item.is_gifted && (
                    <span className="badge bg-success me-1">
                      Подарено
                    </span>
                  )}

                  {item.is_delivering && (
                    <span className="badge bg-warning me-1">
                      В пути
                    </span>
                  )}
                </div>

                <div className="d-flex gap-2 mb-2">
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() =>
                      reserveItem(
                        item.id
                      )
                    }
                  >
                    Забронировать
                  </button>

                  <button
                    className="btn btn-sm btn-outline-success"
                    onClick={() =>
                      giftItem(
                        item.id
                      )
                    }
                  >
                    Подарено
                  </button>

                  <button
                    className="btn btn-sm btn-outline-warning"
                    onClick={() =>
                      deliverItem(
                        item.id
                      )
                    }
                  >
                    В пути
                  </button>
                </div>

                <div className="d-flex gap-2">
                  <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() =>
                      openEdit(item)
                    }
                  >
                    Редактировать
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      handleDelete(
                        item.id
                      )
                    }
                  >
                    Удалить
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}

      {editItem && (
        <div className="modal d-block">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Редактировать желание</h5>

                <button
                  className="btn-close"
                  onClick={() =>
                    setEditItem(null)
                  }
                />
              </div>

              <div className="modal-body">
                <input
                  className="form-control mb-2"
                  value={editTitle}
                  onChange={(e) =>
                    setEditTitle(
                      e.target.value
                    )
                  }
                />

                <textarea
                  className="form-control mb-2"
                  value={
                    editDescription
                  }
                  onChange={(e) =>
                    setEditDescription(
                      e.target.value
                    )
                  }
                />

                <label>
                  Степень желания: {editRate}
                </label>

                <input
                  type="range"
                  className="form-range"
                  min={MIN_RATE}
                  max={MAX_RATE}
                  value={editRate}
                  onChange={(e) =>
                    setEditRate(
                      Number(
                        e.target
                          .value
                      )
                    )
                  }
                />

                <input
                  type="date"
                  className="form-control mb-2"
                  value={
                    editExpirationDate
                  }
                  onChange={(e) =>
                    setEditExpirationDate(
                      e.target
                        .value
                    )
                  }
                />

                <Typeahead
                  id="edit-tags"
                  multiple
                  allowNew
                  options={allTags}
                  labelKey="name"
                  selected={editTags}
                  onChange={(selected) =>
                    setEditTags(
                      selected as Tag[]
                    )
                  }
                />
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() =>
                    setEditItem(
                      null
                    )
                  }
                >
                  Отмена
                </button>

                <button
                  className="btn btn-primary"
                  onClick={
                    handleSave
                  }
                >
                  Сохранить
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default WishlistPage