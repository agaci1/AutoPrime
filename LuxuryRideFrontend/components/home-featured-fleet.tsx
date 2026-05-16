"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FleetCarImage } from "@/components/fleet-car-image"
import type { StoredRentalCar, StoredSalesCar } from "@/lib/fleet-storage"
import { loadRentalFleet, loadSalesFleet, RENTAL_FLEET_UPDATED, SALES_FLEET_UPDATED } from "@/lib/fleet-storage"
import { defaultRentalFleet, defaultSalesFleet } from "@/lib/default-fleet"
import { Heart } from "lucide-react"

type DisplayCar = {
  name: string
  type: string
  rent: number
  buy?: number | null
  image: string
  available: boolean
}

export function HomeFeaturedFromFleet({
  fallback,
}: {
  fallback: readonly DisplayCar[]
}) {
  const [rows, setRows] = useState<DisplayCar[]>(() => [...fallback])

  useEffect(() => {
    const sync = () => {
      const rentals = loadRentalFleet(defaultRentalFleet)
      const sales = loadSalesFleet(defaultSalesFleet)
      const byName = new Map(sales.map((s) => [s.name.trim().toLowerCase(), s]))
      const sliced = rentals.slice(0, 3).map((r) => mergeRow(r, byName))
      if (sliced.length > 0) setRows(sliced)
    }
    sync()
    window.addEventListener(RENTAL_FLEET_UPDATED, sync)
    window.addEventListener(SALES_FLEET_UPDATED, sync)
    return () => {
      window.removeEventListener(RENTAL_FLEET_UPDATED, sync)
      window.removeEventListener(SALES_FLEET_UPDATED, sync)
    }
  }, [])

  return (
    <div className="grid gap-8 md:grid-cols-3">
      {rows.map((car) => (
        <Card
          key={`${car.name}-${car.image.slice(0, 24)}`}
          className="group overflow-hidden border-border/80 bg-card transition-all hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
        >
          <div className="relative">
            <FleetCarImage
              src={car.image}
              alt={car.name}
              className="h-52 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <button
              type="button"
              className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/70 text-primary backdrop-blur-md transition-colors hover:bg-background/90"
              aria-label="Add to wishlist"
            >
              <Heart className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <div className="absolute right-3 top-3">
              <Badge variant={car.available ? "success" : "warning"}>
                {car.available ? "Available" : "Rented"}
              </Badge>
            </div>
          </div>
          <CardContent className="space-y-4 p-6">
            <div>
              <h3 className="text-xl font-bold text-foreground">{car.name}</h3>
              <p className="text-sm text-muted-foreground">{car.type}</p>
            </div>
            <div className="space-y-1 text-sm">
              <p>
                <span className="text-muted-foreground">Rent: </span>
                <span className="font-semibold text-primary">${car.rent}/day</span>
              </p>
              {car.buy ? (
                <p>
                  <span className="text-muted-foreground">Buy: </span>
                  <span className="font-semibold text-foreground">${car.buy.toLocaleString()}</span>
                </p>
              ) : null}
            </div>
            <div className="flex justify-end pt-2">
              {car.available ? (
                <Button
                  asChild
                  className="rounded-md bg-primary font-semibold text-primary-foreground shadow-md shadow-primary/15 hover:bg-primary/90"
                >
                  <Link href="/auth/login">Book Now</Link>
                </Button>
              ) : (
                <Button disabled variant="secondary" className="rounded-md font-semibold">
                  Unavailable
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function mergeRow(r: StoredRentalCar, saleByName: Map<string, StoredSalesCar>): DisplayCar {
  const match = saleByName.get(r.name.trim().toLowerCase())
  return {
    name: r.name,
    type: r.type,
    rent: r.price,
    buy: match?.price ?? null,
    image: r.image,
    available: r.available,
  }
}
