"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/theme-toggle"
import { Menu, Car, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"

interface NavigationProps {
  isAuthenticated?: boolean
  isAdmin?: boolean
  onLogout?: () => void
}

export function Navigation({ isAuthenticated = false, isAdmin = false, onLogout }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  const publicLinks = [
    { href: "/", label: "Home" },
    { href: "/rentals", label: "Rentals" },
    { href: "/sales", label: "Sales" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ]

  const userLinks = [
    { href: "/dashboard", label: "Home" },
    { href: "/rentals", label: "Rentals" },
    { href: "/sales", label: "Sales" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "/purchase-history", label: "Purchase History" },
  ]

  const adminLinks = [
    { href: "/admin/dashboard", label: "Dashboard" },
    { href: "/admin/manage-rentals", label: "Manage Rentals" },
    { href: "/admin/manage-sales", label: "Manage Sales" },
    { href: "/admin/purchase-history", label: "Purchase History" },
  ]

  const navLinks = isAdmin ? adminLinks : isAuthenticated ? userLinks : publicLinks

  const logoHref = isAdmin ? "/admin/dashboard" : isAuthenticated ? "/dashboard" : "/"

  const handleLogout = () => {
    onLogout?.()
    setIsOpen(false)
  }

  const handleNavClick = (href: string) => {
    setIsOpen(false)
    router.push(href)
  }

  const isHome = pathname === "/"

  const linkClass = (href: string) =>
    cn(
      "text-sm font-medium transition-colors whitespace-nowrap",
      pathname === href || (href !== "/" && pathname.startsWith(href))
        ? "text-primary"
        : isHome
          ? "text-white/90 hover:text-primary"
          : "text-foreground/90 hover:text-primary",
    )

  return (
    <nav
      className={cn(
        "z-50 border-b backdrop-blur-md",
        isHome
          ? "absolute inset-x-0 top-0 border-white/10 bg-black/30"
          : "sticky top-0 border-border/80 bg-background/85",
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href={logoHref}
            className="flex shrink-0 items-center gap-2 transition-opacity hover:opacity-90"
          >
            <Car className="h-8 w-8 text-primary" strokeWidth={1.5} />
            <span className={cn("text-lg font-bold tracking-tight", isHome ? "text-white" : "text-foreground")}>
              AutoPrime
            </span>
          </Link>

          <div className="hidden md:flex flex-1 justify-center px-4">
            <div className="flex items-center gap-8">
              {navLinks.map((item) => (
                <Link key={item.href} href={item.href} className={linkClass(item.href)}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />
            {!isAuthenticated && !isAdmin ? (
              <Button
                asChild
                className="hidden sm:inline-flex rounded-md bg-primary px-5 font-semibold text-primary-foreground shadow-none hover:bg-primary/90"
              >
                <Link href="/auth/login">Login / Register</Link>
              </Button>
            ) : null}

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden text-foreground hover:bg-accent">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 border-border bg-card">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2 text-left">
                    <Car className="h-8 w-8 text-primary" strokeWidth={1.5} />
                    <span className="text-xl font-bold text-card-foreground">AutoPrime</span>
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-8 flex h-[calc(100vh-8rem)] flex-col">
                  <div className="flex-1 space-y-1">
                    {navLinks.map((item) => (
                      <button
                        key={item.href}
                        type="button"
                        onClick={() => handleNavClick(item.href)}
                        className={cn(
                          "flex w-full items-center rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors",
                          pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
                            ? "bg-primary/15 text-primary"
                            : "text-card-foreground hover:bg-muted",
                        )}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                  {!isAuthenticated && !isAdmin ? (
                    <div className="border-t border-border pt-4">
                      <Button asChild className="w-full rounded-md bg-primary font-semibold text-primary-foreground">
                        <Link href="/auth/login" onClick={() => setIsOpen(false)}>
                          Login / Register
                        </Link>
                      </Button>
                    </div>
                  ) : (
                    <div className="border-t border-border pt-4">
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={handleLogout}
                      >
                        <LogOut className="mr-3 h-5 w-5" />
                        Logout
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>

            {isAuthenticated || isAdmin ? (
              <Button
                variant="ghost"
                size="sm"
                className="hidden md:inline-flex text-muted-foreground hover:text-destructive"
                onClick={() => onLogout?.()}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </nav>
  )
}
