import type { WishlistItem } from "../../types/wishlistItem"

interface Props {
  item: WishlistItem
  readonly?: boolean
  onEdit?: () => void
  onDelete?: () => void
  onReserve?: () => void
  onGift?: () => void
  onDeliver?: () => void
}

const WishlistItemCard = ({
  item,
  readonly,
  onEdit,
  onDelete,
  onReserve,
  onGift,
  onDeliver,
}: Props) => {
  return (
    <div className="card">
      <div className="card-body">
        <h5>{item.title}</h5>

        <p>{item.description}</p>

        <p>Степень желания: {item.rate}</p>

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
              Доставляется
            </span>
          )}
        </div>

        {/* friend buttons */}

        <div className="d-flex gap-2 mb-2">
          <button
            className="btn btn-sm btn-outline-primary"
            onClick={onReserve}
          >
            Забронировано
          </button>

          <button
            className="btn btn-sm btn-outline-success"
            onClick={onGift}
          >
            Подарено
          </button>

          <button
            className="btn btn-sm btn-outline-warning"
            onClick={onDeliver}
          >
            Доставляется
          </button>
        </div>

        {/* owner buttons */}

        {!readonly && (
          <div className="d-flex gap-2">
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={onEdit}
            >
              Редактировать
            </button>

            <button
              className="btn btn-danger btn-sm"
              onClick={onDelete}
            >
              Удалить
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default WishlistItemCard