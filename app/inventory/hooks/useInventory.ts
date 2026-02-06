import { useState, useMemo, useEffect } from 'react'
import { inventoryService } from '../services/inventoryService'

type Item = {
  id: number
  name: string
  category: string
  price: number
  quantity: number
}

type GroupedInventory = {
  category: string
  items: Item[]
  totalValue: number
}

export const useInventory = () => {
  const [rawData, setRawData] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    getDataInventory()
  }, [])

  const getDataInventory = async () => {
    setLoading(true)
    try {
      const res = await inventoryService.getInventory()
      setRawData(res.data.data)
    } catch (error) {
      setRawData([])
      console.error("Error fetching inventory data:", error)
    } finally {
      setLoading(false)
    }
  }

  const inventory = useMemo<GroupedInventory[]>(() => {
    const cleaned = rawData.filter(
      item => item.id !== null && item.name?.trim() !== ""
    )

    const map: Record<string, GroupedInventory> = {}

    cleaned.forEach(item => {
      const total = item.price * item.quantity

      if (!map[item.category]) {
        map[item.category] = {
          category: item.category,
          items: [],
          totalValue: 0
        }
      }

      map[item.category].items.push(item)
      map[item.category].totalValue += total
    })

    return Object.values(map)
      .map(group => ({
        ...group,
        items: group.items.filter(item =>
          item.name.toLowerCase().includes(search.toLowerCase())
        )
      }))
      .filter(group => group.items.length > 0)
      .sort((a, b) => b.totalValue - a.totalValue)
  }, [rawData, search])

  const decreaseStock = (category: string, itemId: number) => {
    setRawData(prev =>
      prev.map(item =>
        item.id === itemId
          ? { ...item, quantity: Math.max(0, item.quantity - 1) }
          : item
      )
    )
  }

  const deleteItem = (itemId: number) => {
    setRawData(prev => prev.filter(item => item.id !== itemId))
  }

  return {
    search,
    setSearch,
    loading,
    getDataInventory,
    inventory,
    decreaseStock,
    deleteItem
  }
}