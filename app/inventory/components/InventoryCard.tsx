type Item = {
  id: number
  name: string
  category: string
  price: number
  quantity: number
}

type Props = {
  item?: Item
  loading?: boolean
  onDecrease?: () => void
  onDelete?: () => void
}

export default function InventoryCard({item,onDecrease, onDelete, loading}: Props) {
  if (loading) {
    return (
      <div className="rounded-2xl border border-gray-200 p-4 space-y-3 animate-pulse">
        <div className="h-4 w-2/3 bg-gray-300 rounded" />
        <div className="h-3 w-1/2 bg-gray-300 rounded" />
        <div className="h-3 w-1/3 bg-gray-300 rounded" />
        <div className="flex gap-2 pt-2">
          <div className="h-8 w-10 bg-gray-300 rounded" />
          <div className="h-8 w-16 bg-gray-300 rounded" />
        </div>
      </div>
    )
  }

  if (!item) return null

  const outOfStock = item.quantity === 0

  return (
    <div
      className={`rounded-2xl border border-gray-200 p-4 space-y-2 transition flex justify-between items-center md:block ${
        outOfStock ? "bg-gray-200 opacity-60" : "bg-white"
      }`}
    >
      <div>
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-sm">Price: ${item.price.toLocaleString()}</p>
        <p className="text-sm">Quantity: {item.quantity}</p>

        {outOfStock && (
          <span className="text-xs text-red-600 font-semibold">
            Out of Stock
          </span>
        )}
      </div>

      <div className="flex gap-2 pt-2">
        <button
          onClick={onDecrease}
          className="px-2 py-1 text-sm border rounded cursor-pointer hover:bg-gray-300 disabled:opacity-50"
          disabled={outOfStock}
        >
          -1
        </button>
        <button
          onClick={onDelete}
          className="px-2 py-1 text-sm border rounded cursor-pointer text-red-600 hover:bg-red-100 disabled:opacity-50"
          disabled={outOfStock}
        >
          Delete
        </button>
      </div>
    </div>
  )
}
