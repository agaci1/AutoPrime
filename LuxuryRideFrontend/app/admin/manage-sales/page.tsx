"use client"

import type React from "react"
import { useEffect, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit, Trash2, ImageIcon } from "lucide-react"
import type { StoredSalesCar } from "@/lib/fleet-storage"
import { loadSalesFleet, saveSalesFleet } from "@/lib/fleet-storage"
import { defaultSalesFleet } from "@/lib/default-fleet"
import { FleetCarImage } from "@/components/fleet-car-image"
import { cn } from "@/lib/utils"

export default function ManageSalesPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [cars, setCars] = useState<StoredSalesCar[]>(defaultSalesFleet)
  const [hydrated, setHydrated] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingCar, setEditingCar] = useState<StoredSalesCar | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    price: "",
    year: "",
    mileage: "",
    fuel: "",
    available: true,
    image: "",
  })
  const router = useRouter()

  useEffect(() => {
    const auth = localStorage.getItem("adminAuth")
    if (!auth) router.push("/auth/admin-login")
    else setIsAuthenticated(true)
  }, [router])

  useEffect(() => {
    const loaded = loadSalesFleet(defaultSalesFleet)
    setCars(loaded)
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    saveSalesFleet(cars)
  }, [cars, hydrated])

  const handleLogout = () => {
    localStorage.removeItem("adminAuth")
    router.push("/")
  }

  const openAdd = () => {
    setEditingCar(null)
    setFormData({
      name: "",
      type: "",
      price: "",
      year: "",
      mileage: "",
      fuel: "",
      available: true,
      image: "",
    })
    setIsDialogOpen(true)
  }

  const handleEditCar = (car: StoredSalesCar) => {
    setEditingCar(car)
    setFormData({
      name: car.name,
      type: car.type,
      price: car.price.toString(),
      year: car.year.toString(),
      mileage: car.mileage.toString(),
      fuel: car.fuel,
      available: car.available,
      image: car.image,
    })
    setIsDialogOpen(true)
  }

  const handleDeleteCar = (carId: number) => {
    if (!confirm("Delete this listing?")) return
    setCars((prev) => prev.filter((car) => car.id !== carId))
  }

  const onImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !file.type.startsWith("image/")) return
    const reader = new FileReader()
    reader.onload = () => setFormData((prev) => ({ ...prev, image: String(reader.result || "") }))
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const imageSrc = formData.image.trim() || "/placeholder.svg?height=200&width=300"

    if (editingCar) {
      setCars((prev) =>
        prev.map((car) =>
          car.id === editingCar.id
            ? {
                ...car,
                name: formData.name,
                type: formData.type,
                price: Number.parseInt(formData.price, 10),
                year: Number.parseInt(formData.year, 10),
                mileage: Number.parseInt(formData.mileage, 10),
                fuel: formData.fuel,
                available: formData.available,
                image: imageSrc,
              }
            : car,
        ),
      )
    } else {
      const nextId = Math.max(0, ...cars.map((c) => c.id)) + 1
      const newCar: StoredSalesCar = {
        id: nextId,
        name: formData.name,
        type: formData.type,
        price: Number.parseInt(formData.price, 10),
        year: Number.parseInt(formData.year, 10),
        mileage: Number.parseInt(formData.mileage, 10),
        fuel: formData.fuel,
        available: formData.available,
        image: imageSrc,
      }
      setCars((prev) => [...prev, newCar])
    }
    setIsDialogOpen(false)
  }

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">
        Loading…
      </div>
    )
  }

  const previewSrc = formData.image || "/placeholder.svg?height=200&width=300"

  return (
    <div className="min-h-screen bg-background">
      <Navigation isAuthenticated={true} isAdmin={true} onLogout={handleLogout} />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Manage Sales Cars</h1>
            <p className="mt-2 text-muted-foreground">Add, edit, or remove cars for sale</p>
          </div>

          <Button type="button" onClick={openAdd}>
            <Plus className="mr-2 h-4 w-4" />
            Add Car
          </Button>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="border-border bg-card sm:max-w-[460px]">
            <DialogHeader>
              <DialogTitle>{editingCar ? "Edit Car" : "Add New Car"}</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Upload showroom photos or paste a hosted image URL.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="overflow-hidden rounded-lg border border-border bg-muted/40">
                <div className="relative aspect-[16/10] w-full bg-black/60">
                  {previewSrc.startsWith("data:") ? (
                    <img src={previewSrc || "/placeholder.svg"} alt="" className="size-full object-cover" />
                  ) : (
                    <Image
                      src={previewSrc}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="460px"
                      unoptimized={
                        previewSrc.startsWith("/placeholder") || previewSrc.includes("placeholder.svg")
                      }
                    />
                  )}
                  <label className="absolute bottom-3 right-3 inline-flex cursor-pointer items-center gap-2 rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow-lg hover:bg-primary/90">
                    <ImageIcon className="h-4 w-4" />
                    Upload
                    <input type="file" accept="image/*" className="hidden" onChange={onImageFile} />
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="imageUrl">Image URL (optional)</Label>
                <Input
                  id="imageUrl"
                  placeholder="https://…"
                  value={formData.image.startsWith("data:") ? "" : formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="border-border focus-visible:ring-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Car Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="border-border focus-visible:ring-primary"
                />
              </div>

              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                  <SelectTrigger className="border-border focus:ring-primary">
                    <SelectValue placeholder="Select car type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Sedan">Sedan</SelectItem>
                    <SelectItem value="SUV">SUV</SelectItem>
                    <SelectItem value="Hatchback">Hatchback</SelectItem>
                    <SelectItem value="Coupe">Coupe</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Price ($)</Label>
                  <Input
                    id="price"
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                    className="border-border focus-visible:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="year">Year</Label>
                  <Input
                    id="year"
                    type="number"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    required
                    className="border-border focus-visible:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="mileage">Mileage</Label>
                <Input
                  id="mileage"
                  type="number"
                  value={formData.mileage}
                  onChange={(e) => setFormData({ ...formData, mileage: e.target.value })}
                  required
                  className="border-border focus-visible:ring-primary"
                />
              </div>

              <div className="space-y-2">
                <Label>Fuel Type</Label>
                <Select value={formData.fuel} onValueChange={(value) => setFormData({ ...formData, fuel: value })}>
                  <SelectTrigger className="border-border focus:ring-primary">
                    <SelectValue placeholder="Select fuel type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Gasoline">Gasoline</SelectItem>
                    <SelectItem value="Diesel">Diesel</SelectItem>
                    <SelectItem value="Hybrid">Hybrid</SelectItem>
                    <SelectItem value="Electric">Electric</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Availability</Label>
                <Select
                  value={formData.available.toString()}
                  onValueChange={(value) => setFormData({ ...formData, available: value === "true" })}
                >
                  <SelectTrigger className="border-border focus:ring-primary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Available</SelectItem>
                    <SelectItem value="false">Sold</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <DialogFooter className="gap-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">{editingCar ? "Update Car" : "Add Car"}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <Card
              key={car.id}
              className={cn(
                "overflow-hidden border-border/80 bg-card transition-all hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5",
              )}
            >
              <FleetCarImage src={car.image} alt={car.name} className="h-48 w-full object-cover" />
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="text-lg text-foreground">{car.name}</CardTitle>
                  <Badge variant={car.available ? "success" : "warning"}>{car.available ? "Available" : "Sold"}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-2 text-muted-foreground">
                  {car.type} • {car.year} • {car.fuel}
                </p>
                <p className="mb-3 text-sm text-muted-foreground">{car.mileage.toLocaleString()} miles</p>
                <p className="mb-5 text-2xl font-bold text-primary">${car.price.toLocaleString()}</p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    type="button"
                    className="border-border hover:border-primary/50"
                    onClick={() => handleEditCar(car)}
                  >
                    <Edit className="mr-1 h-4 w-4" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    type="button"
                    className="border-destructive/40 text-destructive hover:bg-destructive/10"
                    onClick={() => handleDeleteCar(car.id)}
                  >
                    <Trash2 className="mr-1 h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {cars.length === 0 ? (
          <div className="py-14 text-center text-muted-foreground">No vehicles listed.</div>
        ) : null}
      </div>
    </div>
  )
}
