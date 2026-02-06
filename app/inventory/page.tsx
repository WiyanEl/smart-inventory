'use client'

import SearchBar from "./components/SearchBar"
import InventoryCard from './components/InventoryCard'
import { useInventory } from "./hooks/useInventory"

export default function InventoryPage() {
  const { 
    search, 
    setSearch,
    loading,
    inventory,
    decreaseStock,
    deleteItem
  } = useInventory()

  return (
    <>
      <div className="flex min-h-screen justify-center bg-gray-200">
        <div className="p-6 space-y-6 bg-white w-full max-w-4xl">
          <h1 className="text-2xl font-bold text-center">Welcome to the Smart Inventory Dashboard</h1>

          <SearchBar value={search} onChange={setSearch} />

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <InventoryCard key={i} loading />
              ))}
            </div>
          ) : (
            inventory.map(group => (
              <div key={group.category} className="space-y-3">
                <div className="flex justify-between">
                  <h2 className="font-semibold">{group.category}</h2>
                  <span className="text-sm text-gray-600">
                    Total: ${group.totalValue.toLocaleString()}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {group.items.map(item => (
                    <InventoryCard
                      key={item.id}
                      item={item}
                      loading={loading}
                      onDecrease={() =>
                        decreaseStock(group.category, item.id)
                      }
                      onDelete={() => deleteItem(item.id)}
                    />
                  ))}
                </div>
              </div>
            ))
          )}

        </div>
      </div>
    </>
  )
}