import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { BugattiChironScroll } from "@/components/bugatti-chiron-scroll"
import Bugatti3D from "@/components/Bugatti3D"
import { HomeFeaturedFromFleet } from "@/components/home-featured-fleet"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Car,
  Users,
  Award,
  MapPin,
  Phone,
  Instagram,
  MessageCircle,
  Calendar,
  DollarSign,
  Headphones,
  ShieldCheck,
} from "lucide-react"
import { PHONE_PRIMARY, PHONE_SECONDARY, WHATSAPP_URL } from "@/lib/contact-info"
import { fleetImages } from "@/lib/fleet-images"

const staticFeaturedFallback = [
  {
    name: "BMW X5",
    type: "SUV",
    rent: 89,
    buy: 45000,
    image: fleetImages.bmwX5,
    available: true,
  },
  {
    name: "Mercedes C-Class",
    type: "Sedan",
    rent: 75,
    buy: 38000,
    image: fleetImages.mercedesCClass,
    available: true,
  },
  {
    name: "Audi A4",
    type: "Sedan",
    rent: 65,
    buy: 35000,
    image: fleetImages.audiA4,
    available: false,
  },
] as const

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-[100svh] flex flex-col">
        <div className="absolute inset-0">
          <Image
            src="/hero-bmw.png"
            alt="Luxury BMW at sunset"
            fill
            priority
            className="object-cover object-[72%_center] md:object-[68%_center]"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-black/20" />
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-center px-4 pt-28 pb-36 sm:px-6 md:pt-32 md:pb-44 lg:px-8">
          <div className="mx-auto w-full max-w-7xl">
            <div className="max-w-xl md:max-w-2xl">
              <p className="mb-5 inline-flex rounded-full border border-primary/50 bg-black/30 px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-primary backdrop-blur-sm sm:text-xs">
                Premium car experience
              </p>
              <h1 className="text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                Drive <span className="text-primary">Luxury,</span>
                <br />
                Live Premium
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg md:mt-6 md:text-xl">
                Experience the finest collection of premium vehicles for every journey and occasion.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-lg bg-primary px-7 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90"
                >
                  <Link href="/rentals">
                    <Calendar className="h-5 w-5" />
                    Browse Rentals
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-lg border-2 border-white/80 bg-transparent px-7 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href="/sales">
                    <DollarSign className="h-5 w-5" />
                    View Cars for Sale
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Feature bar */}
        <div className="relative z-10 border-t border-white/10 bg-background/80 backdrop-blur-md">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:px-8">
            {[
              { icon: Award, title: "Premium quality", sub: "Hand-selected fleet" },
              { icon: Headphones, title: "24/7 support", sub: "Always here for you" },
              { icon: ShieldCheck, title: "Fully insured", sub: "Drive with confidence" },
              { icon: Car, title: "Flexible plans", sub: "Rent or own" },
            ].map(({ icon: Icon, title, sub }) => (
              <div key={title} className="flex items-center gap-3 text-left">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/15">
                  <Icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{title}</p>
                  <p className="text-sm text-muted-foreground">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Bugatti3D />

      {/* About */}
      <section id="about" className="scroll-mt-20 border-t border-border bg-card py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">About AutoPrime</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
              Over 15 years of experience delivering reliable rentals and quality vehicles for sale—with a standard of
              care you can feel in every mile.
            </p>
            <Button
              asChild
              variant="outline"
              className="mt-8 rounded-full border-primary/40 px-8 text-primary hover:bg-primary/10"
            >
              <Link href="/about">Experience our story</Link>
            </Button>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Car,
                title: "Premium fleet",
                desc: "From refined daily drivers to flagship SUVs—meticulously maintained.",
              },
              {
                icon: Users,
                title: "50,000+ clients",
                desc: "Trusted nationwide for seamless booking and transparent pricing.",
              },
              {
                icon: Award,
                title: "Award winning",
                desc: "Recognized for service excellence and curated inventory year after year.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <Card
                key={title}
                className="border-border/80 bg-background/50 transition-colors hover:border-primary/25 hover:bg-background"
              >
                <CardContent className="p-8 text-center">
                  <Icon className="mx-auto mb-4 h-12 w-12 text-primary" strokeWidth={1.25} />
                  <h3 className="text-xl font-semibold text-foreground">{title}</h3>
                  <p className="mt-2 text-muted-foreground">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured vehicles */}
      <section id="vehicles" className="scroll-mt-20 bg-background py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">Featured Vehicles</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Discover our most requested models—available to rent or purchase.
            </p>
          </div>

          <HomeFeaturedFromFleet
            fallback={[...staticFeaturedFallback]}
          />
        </div>
      </section>

      {/* Quick access */}
      <section className="border-t border-border bg-card py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">Quick Access</h2>
            <p className="text-lg text-muted-foreground">Start with rentals or explore vehicles for sale</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <Card className="border-primary/20 bg-background/80 transition-colors hover:border-primary/40">
              <CardContent className="p-10 text-center">
                <Car className="mx-auto mb-6 h-16 w-16 text-primary" strokeWidth={1.25} />
                <h3 className="text-2xl font-semibold text-foreground">Car Rentals</h3>
                <p className="mb-8 mt-2 text-muted-foreground">Browse our fleet and reserve in minutes</p>
                <Button asChild className="rounded-md bg-primary font-semibold text-primary-foreground hover:bg-primary/90">
                  <Link href="/auth/login">View Rentals</Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="border-primary/20 bg-background/80 transition-colors hover:border-primary/40">
              <CardContent className="p-10 text-center">
                <Award className="mx-auto mb-6 h-16 w-16 text-primary" strokeWidth={1.25} />
                <h3 className="text-2xl font-semibold text-foreground">Car Sales</h3>
                <p className="mb-8 mt-2 text-muted-foreground">Find your next vehicle from our sales floor</p>
                <Button asChild className="rounded-md bg-primary font-semibold text-primary-foreground hover:bg-primary/90">
                  <Link href="/auth/login">View Sales</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 border-t border-border bg-background py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">Contact Us</h2>
            <p className="text-lg text-muted-foreground">We respond quickly—day or night</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: MapPin,
                title: "Visit us",
                lines: ["123 Auto Street", "Downtown, City 12345"],
              },
              {
                icon: Phone,
                title: "Call us",
                lines: [PHONE_PRIMARY, PHONE_SECONDARY, "24/7 concierge"],
              },
              {
                icon: Instagram,
                title: "Follow us",
                lines: ["@autoprime", `WhatsApp: ${PHONE_PRIMARY}`],
              },
            ].map(({ icon: Icon, title, lines }) => (
              <Card key={title} className="border-border/80 bg-card text-center">
                <CardContent className="p-8">
                  <div className="mb-4 flex justify-center gap-3">
                    <Icon className="h-12 w-12 text-primary" strokeWidth={1.25} />
                    {title === "Follow us" ? (
                      <MessageCircle className="h-12 w-12 text-primary" strokeWidth={1.25} />
                    ) : null}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{title}</h3>
                  <p className="mt-2 text-muted-foreground">
                    {lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-16 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Car className="h-8 w-8 text-primary" strokeWidth={1.5} />
                <span className="text-xl font-bold text-foreground">AutoPrime</span>
              </div>
              <p className="text-muted-foreground">
                Premium rentals and sales—meticulously maintained vehicles and service that matches.
              </p>
              <div className="mt-4 flex gap-4 text-muted-foreground">
                <Instagram className="h-6 w-6 cursor-pointer text-primary transition-opacity hover:opacity-80" />
                <MessageCircle className="h-6 w-6 cursor-pointer text-primary transition-opacity hover:opacity-80" />
                <Phone className="h-6 w-6 cursor-pointer text-primary transition-opacity hover:opacity-80" />
              </div>
            </div>
            <div>
              <h3 className="mb-4 text-lg font-semibold text-foreground">Quick links</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="/auth/login" className="hover:text-primary">
                    Car Rentals
                  </Link>
                </li>
                <li>
                  <Link href="/auth/login" className="hover:text-primary">
                    Car Sales
                  </Link>
                </li>
                <li>
                  <Link href="/auth/login" className="hover:text-primary">
                    Login
                  </Link>
                </li>
                <li>
                  <Link href="/auth/admin-login" className="hover:text-primary">
                    Admin Portal
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-lg font-semibold text-foreground">Services</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Short-term Rentals</li>
                <li>Long-term Rentals</li>
                <li>Car Sales</li>
                <li>Vehicle Financing</li>
                <li>Insurance Services</li>
                <li>24/7 Roadside Assistance</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-lg font-semibold text-foreground">Contact</h3>
              <div className="space-y-3 text-muted-foreground">
                <div className="flex gap-2">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p>123 Auto Street</p>
                    <p>Downtown, City 12345</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-primary" />
                  <p>+1 (555) 123-4567</p>
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  <p>WhatsApp: +1 (555) 123-4567</p>
                </div>
                <div className="flex items-center gap-2">
                  <Instagram className="h-5 w-5 text-primary" />
                  <p>@autoprime</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row">
            <div className="text-center md:text-left">
              <p>© 2026 AutoPrime. All rights reserved.</p>
              <p className="mt-1 text-xs text-muted-foreground/80">
                Designed by{" "}
                <span className="font-medium text-primary">DTW Code Studio</span>
              </p>
              <p className="mt-1 text-xs text-muted-foreground/70">
                <a href="tel:+355696851089" className="hover:text-primary transition-colors">
                  +355 69 685 1089
                </a>
                <span className="mx-1.5 text-muted-foreground/50">|</span>
                <a href="tel:+355682733162" className="hover:text-primary transition-colors">
                  +355 68 273 3162
                </a>
              </p>
            </div>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-primary">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-primary">
                Terms of Service
              </Link>
              <Link href="#" className="hover:text-primary">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
