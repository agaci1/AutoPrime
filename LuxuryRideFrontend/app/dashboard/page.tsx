"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { FleetCarImage } from "@/components/fleet-car-image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, DollarSign } from "lucide-react"
import {
  loadRentalFleet,
  loadSalesFleet,
  RENTAL_FLEET_UPDATED,
  SALES_FLEET_UPDATED,
} from "@/lib/fleet-storage"
import { defaultRentalFleet, defaultSalesFleet } from "@/lib/default-fleet"

type FeaturedRow = {
  id: number
  name: string
  type: string
  image: string
  available: boolean
  rentLabel: string
  buyLabel: string
}

function buildFeaturedRows(): FeaturedRow[] {
  const rentals = loadRentalFleet(defaultRentalFleet).slice(0, 3)
  const sales = loadSalesFleet(defaultSalesFleet)
  const saleBy = new Map(sales.map((s) => [s.name.trim().toLowerCase(), s]))
  return rentals.map((r) => {
    const m = saleBy.get(r.name.trim().toLowerCase())
    return {
      id: r.id,
      name: r.name,
      type: r.type,
      image: r.image,
      available: r.available,
      rentLabel: `$${r.price}/day`,
      buyLabel: m ? `$${m.price.toLocaleString()}` : "—",
    }
  })
}

export default function DashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [featured, setFeatured] = useState<FeaturedRow[]>(() => buildFeaturedRows())
  const router = useRouter()

  const reloadFeatured = useCallback(() => {
    setFeatured(buildFeaturedRows())
  }, [])

  useEffect(() => {
    const auth = localStorage.getItem("userAuth")
    if (!auth) {
      router.push("/auth/login")
    } else {
      setIsAuthenticated(true)
    }
  }, [router])

  useEffect(() => {
    reloadFeatured()
    window.addEventListener(RENTAL_FLEET_UPDATED, reloadFeatured)
    window.addEventListener(SALES_FLEET_UPDATED, reloadFeatured)
    window.addEventListener("storage", reloadFeatured)
    return () => {
      window.removeEventListener(RENTAL_FLEET_UPDATED, reloadFeatured)
      window.removeEventListener(SALES_FLEET_UPDATED, reloadFeatured)
      window.removeEventListener("storage", reloadFeatured)
    }
  }, [reloadFeatured])

  const handleLogout = () => {
    localStorage.removeItem("userAuth")
    router.push("/")
  }

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">
        Loading…
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation isAuthenticated={true} onLogout={handleLogout} />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Welcome to AutoPrime</h1>
          <p className="mt-2 text-muted-foreground">Choose from our rental or sales options</p>
        </div>

        <div className="mb-12 grid gap-6 md:grid-cols-2">
          <Card className="border-border/80 transition-all hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-6 w-6 text-primary" />
                Car Rentals
              </CardTitle>
              <CardDescription>Browse and book rental vehicles</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/rentals">View Rental Cars</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/80 transition-all hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-6 w-6 text-primary" />
                Car Sales
              </CardTitle>
              <CardDescription>Browse and purchase vehicles</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/sales">View Cars for Sale</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8">
          <h2 className="mb-6 text-2xl font-bold text-foreground">Featured Vehicles</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((car) => (
              <Card
                key={car.id}
                className="group overflow-hidden border-border/80 transition-all hover:border-primary/25"
              >
                <FleetCarImage
                  src={car.image || "/placeholder.svg"}
                  alt={car.name}
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <CardContent className="p-4">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold text-foreground">{car.name}</h3>
                    <Badge variant={car.available ? "success" : "warning"}>
                      {car.available ? "Available" : "Rented"}
                    </Badge>
                  </div>
                  <p className="mb-3 text-muted-foreground">{car.type}</p>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-sm">
                      <p className="text-muted-foreground">
                        Rent: <span className="font-semibold text-primary">{car.rentLabel}</span>
                      </p>
                      <p className="text-muted-foreground">
                        Buy:{" "}
                        <span className="font-semibold text-foreground">
                          {car.buyLabel === "—" ? "Ask us" : car.buyLabel}
                        </span>
                      </p>
                    </div>
                    <Button size="sm" disabled={!car.available} className="shrink-0 font-semibold">
                      {car.available ? "Book Now" : "Unavailable"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
