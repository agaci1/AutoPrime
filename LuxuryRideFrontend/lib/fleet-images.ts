/** Local fleet photos under /public/fleet */
export const fleetImages = {
  bmwX5: "/fleet/bmw-x5.jpg",
  mercedesCClass: "/fleet/mercedes-c-class.jpg",
  audiA4: "/fleet/audi-a4.jpg",
  toyotaCamry: "/fleet/toyota-camry.jpg",
  hondaCrv: "/fleet/honda-cr-v.jpg",
  teslaModel3: "/fleet/tesla-model-3.jpg",
} as const

export function isPlaceholderImage(src: string | undefined): boolean {
  if (!src) return true
  return src.includes("placeholder")
}
