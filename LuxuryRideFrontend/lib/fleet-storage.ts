import { isPlaceholderImage } from "./fleet-images"

export const RENTAL_FLEET_KEY = "autoprime-rental-fleet"
export const SALES_FLEET_KEY = "autoprime-sales-fleet"

export const RENTAL_FLEET_UPDATED = "autoprime-rental-fleet-updated"
export const SALES_FLEET_UPDATED = "autoprime-sales-fleet-updated"

export type StoredRentalCar = {
  id: number
  name: string
  type: string
  price: number
  image: string
  available: boolean
  year: number
  fuel: string
}

export type StoredSalesCar = {
  id: number
  name: string
  type: string
  price: number
  image: string
  available: boolean
  year: number
  mileage: number
  fuel: string
}

function mergeFleetPhotos<T extends { id: number; image: string }>(stored: T[], fallback: T[]): T[] {
  const fallbackById = new Map(fallback.map((car) => [car.id, car]))
  return stored.map((car) => {
    const defaultCar = fallbackById.get(car.id)
    if (defaultCar && isPlaceholderImage(car.image) && !isPlaceholderImage(defaultCar.image)) {
      return { ...car, image: defaultCar.image }
    }
    return car
  })
}

export function loadRentalFleet(fallback: StoredRentalCar[]): StoredRentalCar[] {
  if (typeof window === "undefined") return fallback
  try {
    const raw = localStorage.getItem(RENTAL_FLEET_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return fallback
    return mergeFleetPhotos(parsed as StoredRentalCar[], fallback)
  } catch {
    return fallback
  }
}

export function saveRentalFleet(cars: StoredRentalCar[]) {
  localStorage.setItem(RENTAL_FLEET_KEY, JSON.stringify(cars))
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(RENTAL_FLEET_UPDATED))
  }
}

export function loadSalesFleet(fallback: StoredSalesCar[]): StoredSalesCar[] {
  if (typeof window === "undefined") return fallback
  try {
    const raw = localStorage.getItem(SALES_FLEET_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return fallback
    return mergeFleetPhotos(parsed as StoredSalesCar[], fallback)
  } catch {
    return fallback
  }
}

export function saveSalesFleet(cars: StoredSalesCar[]) {
  localStorage.setItem(SALES_FLEET_KEY, JSON.stringify(cars))
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(SALES_FLEET_UPDATED))
  }
}
