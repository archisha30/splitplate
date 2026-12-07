// All data here is mock. Fees are illustrative, not real Swiggy pricing.
// A real Swiggy MCP call could replace `restaurants` and `menus` later.

export const HOSTEL = 'PST Hostel · Block B · Floor 3'

export const FEES = {
  delivery: 39,
  platform: 10,
  smallOrder: 25,
  smallOrderBelow: 199, // small-order fee applies under this subtotal
  freeDeliveryFrom: 599, // delivery fee waived at or above this subtotal
}

export function orderFees(subtotal: number) {
  const delivery = subtotal >= FEES.freeDeliveryFrom ? 0 : FEES.delivery
  const small = subtotal < FEES.smallOrderBelow ? FEES.smallOrder : 0
  return delivery + small + FEES.platform
}

export type Restaurant = {
  id: string
  name: string
  cuisine: string
  eta: string
  rating: number
  icon: 'bowl' | 'roll' | 'cup'
  tint: string
  area: string
  offer: string
}

export const restaurants: Restaurant[] = [
  { id: 'r1', name: 'Midnight Biryani Co.', cuisine: 'Biryani, North Indian', eta: '25 min', rating: 4.3, icon: 'bowl', tint: '#FF7A1A', area: 'Koramangala', offer: 'ITEMS AT ₹139' },
  { id: 'r2', name: 'Campus Rolls', cuisine: 'Rolls, Wraps', eta: '20 min', rating: 4.1, icon: 'roll', tint: '#E8486B', area: 'Near PST Hostel', offer: '20% OFF UPTO ₹50' },
  { id: 'r3', name: 'Maggi Point', cuisine: 'Snacks, Chai', eta: '15 min', rating: 4.4, icon: 'cup', tint: '#12A36B', area: 'Campus Gate 2', offer: 'FREE CHAI ABOVE ₹99' },
]

export type MenuItem = { id: string; name: string; price: number; veg: boolean }

export const menus: Record<string, MenuItem[]> = {
  r1: [
    { id: 'm1', name: 'Chicken Dum Biryani', price: 179, veg: false },
    { id: 'm2', name: 'Veg Biryani', price: 139, veg: true },
    { id: 'm3', name: 'Paneer Tikka (6 pc)', price: 149, veg: true },
    { id: 'm4', name: 'Gulab Jamun (2 pc)', price: 49, veg: true },
    { id: 'm5', name: 'Coke 300 ml', price: 40, veg: true },
  ],
  r2: [
    { id: 'm6', name: 'Egg Roll', price: 79, veg: false },
    { id: 'm7', name: 'Paneer Kathi Roll', price: 109, veg: true },
    { id: 'm8', name: 'Chicken Tikka Roll', price: 129, veg: false },
    { id: 'm9', name: 'Masala Fries', price: 69, veg: true },
  ],
  r3: [
    { id: 'm10', name: 'Cheese Maggi', price: 79, veg: true },
    { id: 'm11', name: 'Masala Maggi', price: 59, veg: true },
    { id: 'm12', name: 'Bun Maska', price: 39, veg: true },
    { id: 'm13', name: 'Cutting Chai', price: 20, veg: true },
  ],
}

export type Mode = 'group' | 'pool'

export type OpenOrder = {
  id: string
  mode: Mode
  host: string
  room: string
  restaurantId: string
  joined: number
  minPeople: number
  closesInSec: number
}

export const openOrders: OpenOrder[] = [
  { id: 'o1', mode: 'group', host: 'Riya', room: '304', restaurantId: 'r1', joined: 1, minPeople: 4, closesInSec: 9 * 60 + 42 },
  { id: 'o2', mode: 'group', host: 'Sneha', room: '311', restaurantId: 'r3', joined: 2, minPeople: 3, closesInSec: 4 * 60 + 15 },
  { id: 'o3', mode: 'pool', host: 'Floor 3 pool', room: 'Open to all rooms', restaurantId: 'r2', joined: 3, minPeople: 6, closesInSec: 12 * 60 + 5 },
]

// Floor mates used to fill orders. Their items are picked from the current menu.
export const floorMates = [
  { name: 'Meera', room: '306' },
  { name: 'Ananya', room: '309' },
  { name: 'Kavya', room: '302' },
  { name: 'Diya', room: '315' },
  { name: 'Ishita', room: '308' },
  { name: 'Tanvi', room: '301' },
]

export type Line = { name: string; price: number; qty: number }
export type Person = { name: string; room: string; you?: boolean; items: Line[] }

export const subtotalOf = (p: Person) => p.items.reduce((s, i) => s + i.price * i.qty, 0)

export function mockItemsFor(restaurantId: string, seed: number): Line[] {
  const menu = menus[restaurantId]
  const first = menu[seed % menu.length]
  const lines: Line[] = [{ name: first.name, price: first.price, qty: 1 }]
  if (seed % 2 === 1) {
    const extra = menu[(seed + 3) % menu.length]
    if (extra.id !== first.id) lines.push({ name: extra.name, price: extra.price, qty: 1 })
  }
  return lines
}

export const rupees = (n: number) => `₹${Math.round(n)}`

export const clock = (sec: number) => {
  const s = Math.max(0, sec)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
