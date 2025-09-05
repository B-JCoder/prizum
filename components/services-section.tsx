"use client"

import { Button } from "@/components/ui/button"
import { Car, Sparkles, Shield, Zap, Chrome, Lightbulb, Palette, Sun } from "lucide-react"
import { useState } from "react"

export function ServicesSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const services = [
    {
      icon: Sparkles,
      title: "Interior Cleaning",
      description: "Deep interior cleaning that removes dirt, dust, and odors from every surface.",
      features: [
        "Dry vacuum treatment",
        "Electric brush cleaning",
        "Soap base clean & full wipe down",
        "Dust/dirt air blasting",
        "Spot vacuum detailing",
      ],
      gradient: "from-primary/10 to-secondary/10",
    },
    {
      icon: Car,
      title: "Exterior Cleaning",
      description: "Complete exterior cleaning with protective treatments to keep your car looking new.",
      features: [
        "Hand wash service",
        "Pressure wash cleaning",
        "Tire cleaning & treatment",
        "Polish and wax application",
      ],
      gradient: "from-secondary/10 to-accent/10",
    },
    {
      icon: Shield,
      title: "Ceramic Coating",
      description: "Advanced ceramic protection that provides long-lasting shine and protection.",
      features: [
        "Professional ceramic application",
        "Long-term paint protection",
        "Enhanced gloss and depth",
        "Hydrophobic properties",
      ],
      gradient: "from-accent/10 to-primary/10",
    },
    {
      icon: Palette,
      title: "Paint Correction",
      description: "Professional paint correction to remove swirl marks and restore original finish.",
      features: ["Swirl mark removal", "Scratch correction", "Paint restoration", "Professional polishing"],
      gradient: "from-primary/10 to-secondary/10",
    },
    {
      icon: Chrome,
      title: "Chrome Delete",
      description: "Transform your vehicle's appearance with professional chrome delete services.",
      features: ["Chrome trim removal", "Professional vinyl wrapping", "Color matching options", "Clean modern look"],
      gradient: "from-secondary/10 to-accent/10",
    },
    {
      icon: Zap,
      title: "Badge Delete",
      description: "Clean, minimalist look by professionally removing vehicle badges and emblems.",
      features: ["Badge removal service", "Adhesive cleanup", "Paint touch-up if needed", "Sleek appearance"],
      gradient: "from-accent/10 to-primary/10",
    },
    {
      icon: Lightbulb,
      title: "Headlights Correction",
      description: "Restore clarity and brightness to your headlights for improved visibility and appearance.",
      features: ["Headlight restoration", "UV damage repair", "Clarity enhancement", "Protective coating application"],
      gradient: "from-primary/10 to-secondary/10",
    },
    {
      icon: Sun,
      title: "Window Tinting",
      description: "Professional window tinting for privacy, UV protection, and enhanced appearance.",
      features: ["Professional tint installation", "UV protection", "Privacy enhancement", "Heat reduction"],
      gradient: "from-secondary/10 to-accent/10",
    },
  ]

  return (
    <section id="services" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="animate-fade-in">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
              Professional car detailing services designed to restore and protect your vehicle's appearance.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative bg-gradient-to-br ${service.gradient} backdrop-blur-sm border border-border/50 rounded-xl p-6 shadow-lg hover-lift transition-all duration-500 ${
                hoveredCard === index ? "scale-105 shadow-2xl" : ""
              }`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>

              <div className="relative z-10">
                <div className="relative mb-4">
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                  <service.icon className="relative h-10 w-10 text-primary mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500" />
                </div>

                <h3 className="text-lg font-semibold text-card-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm text-pretty leading-relaxed">{service.description}</p>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="text-xs text-muted-foreground flex items-start group-hover:text-foreground transition-colors duration-300"
                      style={{ animationDelay: `${featureIndex * 100}ms` }}
                    >
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 mt-1.5 group-hover:scale-125 transition-transform duration-300"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={scrollToContact}
                  className="w-full hover-glow group-hover:shadow-lg transition-all duration-300"
                  size="sm"
                >
                  Book Service
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
