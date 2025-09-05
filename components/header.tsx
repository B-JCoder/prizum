"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, Search, ChevronDown } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      const searchTerms = searchQuery.toLowerCase()
      if (searchTerms.includes("service") || searchTerms.includes("detail") || searchTerms.includes("wash")) {
        window.location.href = "/services"
      } else if (searchTerms.includes("price") || searchTerms.includes("cost")) {
        scrollToSection("pricing")
      } else if (searchTerms.includes("contact") || searchTerms.includes("phone")) {
        scrollToSection("contact")
      } else {
        window.location.href = "/services"
      }
      setSearchOpen(false)
      setSearchQuery("")
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/98 backdrop-blur-md border-b border-border shadow-lg"
          : "bg-background/95 backdrop-blur-sm border-b border-border/50"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <nav className="hidden lg:flex items-center space-x-6">
            <button
              onClick={() => scrollToSection("hero")}
              className="relative text-foreground hover:text-primary transition-all duration-300 group py-2"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="relative text-foreground hover:text-primary transition-all duration-300 group py-2"
            >
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </button>

            {/* Services Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="relative text-foreground hover:text-primary transition-all duration-300 group py-2 flex items-center gap-1">
                Services
                <ChevronDown className="h-4 w-4" />
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-background border-border">
                <DropdownMenuItem asChild>
                  <Link href="/services/detail-packages" className="cursor-pointer">
                    Detail Packages
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/services/maintenance" className="cursor-pointer">
                    Maintenance
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/services/paint-corrections-ceramic-coatings" className="cursor-pointer">
                    Paint Corrections & Ceramic Coatings
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <button
              onClick={() => scrollToSection("gallery")}
              className="relative text-foreground hover:text-primary transition-all duration-300 group py-2"
            >
              Gallery
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="relative text-foreground hover:text-primary transition-all duration-300 group py-2"
            >
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </button>
          </nav>

          <div className="flex items-center group">
            <Link href="/" className="transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/prizm-logo.jpg"
                alt="PRIZM DETAILING Logo"
                width={140}
                height={50}
                className="h-10 w-auto sm:h-12"
                priority
              />
            </Link>
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex items-center gap-2 hover:bg-muted transition-all duration-300"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Search Services</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSearch} className="flex gap-2">
                  <Input
                    placeholder="Search for services, pricing, contact..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit" size="sm">
                    <Search className="h-4 w-4" />
                  </Button>
                </form>
              </DialogContent>
            </Dialog>

            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open("tel:2144828396")}
              className="flex items-center gap-2 hover-lift group transition-all duration-300"
            >
              <Phone className="h-4 w-4 group-hover:animate-pulse" />
              Call Now
            </Button>
            <Button
              onClick={() => scrollToSection("contact")}
              size="sm"
              className="hover-glow transition-all duration-300"
            >
              Book Appointment
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-muted transition-all duration-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className={`transition-transform duration-300 ${isMenuOpen ? "rotate-180" : ""}`}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </div>
          </button>
        </div>

        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-4 border-t border-border">
            <nav className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection("hero")}
                className="text-left text-foreground hover:text-primary hover:translate-x-2 transition-all duration-300"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-left text-foreground hover:text-primary hover:translate-x-2 transition-all duration-300"
              >
                About
              </button>

              {/* Mobile Services Section */}
              <div className="space-y-2">
                <div className="text-foreground font-medium">Services</div>
                <div className="pl-4 space-y-2">
                  <Link
                    href="/services/detail-packages"
                    className="block text-sm text-muted-foreground hover:text-primary hover:translate-x-2 transition-all duration-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Detail Packages
                  </Link>
                  <Link
                    href="/services/maintenance"
                    className="block text-sm text-muted-foreground hover:text-primary hover:translate-x-2 transition-all duration-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Maintenance
                  </Link>
                  <Link
                    href="/services/paint-corrections-ceramic-coatings"
                    className="block text-sm text-muted-foreground hover:text-primary hover:translate-x-2 transition-all duration-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Paint Corrections & Ceramic Coatings
                  </Link>
                </div>
              </div>

              <button
                onClick={() => scrollToSection("gallery")}
                className="text-left text-foreground hover:text-primary hover:translate-x-2 transition-all duration-300"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-left text-foreground hover:text-primary hover:translate-x-2 transition-all duration-300"
              >
                Contact
              </button>

              <div className="flex flex-col space-y-2 pt-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open("tel:2144828396")}
                  className="flex items-center gap-2 justify-center hover-lift group"
                >
                  <Phone className="h-4 w-4 group-hover:animate-pulse" />
                  Call Now
                </Button>
                <Button onClick={() => scrollToSection("contact")} size="sm" className="hover-glow">
                  Book Appointment
                </Button>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
