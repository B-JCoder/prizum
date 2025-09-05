"use client"

import { Button } from "@/components/ui/button"
import { Phone, Calendar } from "lucide-react"
import { useEffect, useState } from "react"
import Image from "next/image"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden mt-5">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
        <source src="https://v1.pinimg.com/videos/iht/720p/81/f5/1e/81f51e3203608f704638876a0f08ff46.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in" : "opacity-0 translate-y-8"}`}>
            <div className="flex justify-center mb-12">
              <Image
                src="/images/plogo.png"
                alt="PRIZM DETAILING"
                width={400}
                height={300}
                className="max-w-sm w-full h-auto"
                priority
              />
            </div>
          </div>

          <div
            className={`transition-all duration-1000 delay-700 ${isVisible ? "animate-scale-in" : "opacity-0 scale-95"}`}
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                onClick={scrollToContact}
                className="flex items-center gap-2 text-lg px-8 py-4 hover-lift hover-glow group transition-all duration-300"
              >
                <Calendar className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
                Book Appointment
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => window.open("tel:2144828396")}
                className="flex items-center gap-2 text-lg px-8 py-4 hover-lift border-primary/50 hover:border-primary group transition-all duration-300"
              >
                <Phone className="h-5 w-5 group-hover:animate-pulse" />
                Call Now: (214) 482-8396
              </Button>
            </div>
          </div>

          <div
            className={`transition-all duration-1000 delay-1000 ${isVisible ? "animate-fade-in" : "opacity-0 translate-y-8"}`}
          >
            <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2 hover:text-primary transition-colors duration-300">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                Mobile Service
              </div>
              <div className="flex items-center gap-2 hover:text-primary transition-colors duration-300">
                <div className="w-2 h-2 bg-secondary rounded-full animate-pulse delay-500"></div>
                Professional Results
              </div>
              <div className="flex items-center gap-2 hover:text-primary transition-colors duration-300">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse delay-1000"></div>
                Dallas & Frisco
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
