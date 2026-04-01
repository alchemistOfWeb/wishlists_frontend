import type { WishlistItem } from "../../types/wishlistItem"
import WishlistItemCard from "./WishlistItemCard"

interface Props {
  items: WishlistItem[]
  readonly?: boolean

  onEdit?: (item: WishlistItem) => void
  onDelete?: (id: number) => void
  onReserve?: (id: number) => void
  onGift?: (id: number) => void
  onDeliver?: (id: number) => void
}

const WishlistItemsGrid = ({
  items,
  readonly,
  onEdit,
  onDelete,
  onReserve,
  onGift,
  onDeliver,
}: Props) => {
  return (
    <div className="row">
      {items.map((item) => (
        <div
          key={item.id}
          className="col-md-4 mb-3"
        >
          <WishlistItemCard
            item={item}
            readonly={readonly}
            onEdit={() => onEdit?.(item)}
            onDelete={() => onDelete?.(item.id)}
            onReserve={() =>
              onReserve?.(item.id)
            }
            onGift={() =>
              onGift?.(item.id)
            }
            onDeliver={() =>
              onDeliver?.(item.id)
            }
          />
        </div>
      ))}
    </div>
  )
}

export default WishlistItemsGrid