import axios from "axios"

export const inventoryService = {
  getInventory: async () => {
    return axios.get("/api/inventory")
  }
}