# Smart Inventory Dashboard

A simple inventory dashboard built as part of a technical test.  
This application fetches inventory data from an external API, processes it on the server side, and displays a categorized inventory dashboard with basic stock management features.

---

## 🚀 Tech Stack

- **Next.js (App Router)**
- **TypeScript**
- **Tailwind CSS**
- **Axios**
- **Node.js**

---

## 📦 Features

- Fetch inventory data from external API
- Server-side API proxy to avoid CORS issues
- Data normalization and cleaning:
- Remove items with empty `id` or `name`
- Group inventory items by category
- Display total value per category
- Sort categories by total value (descending)
- Search inventory items by name
- Decrease item stock (`-1`)
- Delete inventory item
- Responsive UI (desktop & mobile friendly)

---

## 🧠 Implementation Details

### API Handling
The external API is accessed through a **Next.js API route**:


This approach is used to:
- Prevent CORS issues on the client side
- Centralize data fetching logic
- Allow easier data transformation before reaching the UI

---

### Data Processing
Before rendering, the data is processed to:

- Filter invalid items:
- Items with empty `id`
- Items with empty `name`
- Group items by `category`
- Calculate total inventory value per category:

- Sort categories by total value (highest first)

---

### State Management
- Inventory data is stored in local component state
- Stock reduction and delete actions update the local state directly
- No external state management library is used to keep the implementation simple and clear

---

## 📱 Responsive Design
The layout adapts for smaller screens:
- Category cards stack vertically
- Buttons remain accessible and readable on mobile devices

---

## 🛠️ Getting Started

### Install dependencies
```bash
pnpm install

pnpm dev -> http://localhost:3000

pnpm build