"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"

type FleetCarImageProps = {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
}

export function FleetCarImage({ src, alt, className, width = 640, height = 400 }: FleetCarImageProps) {
  if (src.startsWith("data:")) {
    return <img src={src} alt={alt} className={cn("object-cover", className)} />
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      unoptimized={src.startsWith("/placeholder") || src.includes("placeholder.svg") || src.endsWith(".svg")}
    />
  )
}
