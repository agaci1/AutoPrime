"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { FleetCarImage } from "@/components/fleet-car-image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { StoredRentalCar } from "@/lib/fleet-storage"
import { loadRentalFleet, RENTAL_FLEET_UPDATED } from "@/lib/fleet-storage"
import { defaultRentalFleet } from "@/lib/default-fleet"
import { Search, Filter, Heart } from "lucide-react"

export default function RentalsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [fleet, setFleet] = useState<StoredRentalCar[]>(defaultRentalFleet)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filteredCars, setFilteredCars] = useState<StoredRentalCar[]>(defaultRentalFleet)
  const router = useRouter()

  const refreshFleet = useCallback(() => {
    setFleet(loadRentalFleet(defaultRentalFleet))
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
    refreshFleet()
    const onUpdate = () => refreshFleet()
    window.addEventListener(RENTAL_FLEET_UPDATED, onUpdate)
    window.addEventListener("storage", onUpdate)
    return () => {
      window.removeEventListener(RENTAL_FLEET_UPDATED, onUpdate)
      window.removeEventListener("storage", onUpdate)
    }
  }, [refreshFleet])

  useEffect(() => {
    let filtered = fleet.filter(
      (car) =>
        car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.type.toLowerCase().includes(searchTerm.toLowerCase()),
    )

    if (filterType !== "all") {
      filtered = filtered.filter((car) => car.type.toLowerCase() === filterType.toLowerCase())
    }

    setFilteredCars(filtered)
  }, [searchTerm, filterType, fleet])

  const handleLogout = () => {
    localStorage.removeItem("userAuth")
    router.push("/")
  }

  const handleBookCar = (carId: number) => {
    // For now, show an alert. Later this can navigate to booking page
    alert(`Booking car with ID: ${carId}. This will be connected to your booking system.`)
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Car Rentals</h1>
          <p className="text-muted-foreground">Find the perfect rental car for your needs</p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search cars..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-full sm:w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="sedan">Sedan</SelectItem>
              <SelectItem value="suv">SUV</SelectItem>
              <SelectItem value="hatchback">Hatchback</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Cars Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map((car) => (
            <Card
              key={car.id}
              className="group overflow-hidden border-border/80 transition-all hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="relative">
                <FleetCarImage
                  src={car.image || "/placeholder.svg"}
                  alt={car.name}
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <button
                  type="button"
                  className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/70 text-primary backdrop-blur-sm hover:bg-background/90"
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
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold text-foreground">{car.name}</h3>
                </div>
                <p className="text-muted-foreground mb-2">
                  {car.type} • {car.year} • {car.fuel}
                </p>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-2xl font-bold text-primary">${car.price}</p>
                    <p className="text-sm text-muted-foreground">per day</p>
                  </div>
                  <Button
                    onClick={() => handleBookCar(car.id)}
                    disabled={!car.available}
                    className="font-semibold"
                  >
                    {car.available ? "Book Now" : "Unavailable"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCars.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No cars found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}
