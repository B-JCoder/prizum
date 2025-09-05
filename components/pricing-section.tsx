"use client"

import { Button } from "@/components/ui/button"
import { Star, ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"
import { Car, Sparkles, Shield, Crown } from "lucide-react"

export function PricingSection() {
  const [expandedLevel, setExpandedLevel] = useState<number | null>(1)

  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const toggleLevel = (level: number) => {
    setExpandedLevel(expandedLevel === level ? null : level)
  }

  const levels = [
    {
      level: 1,
      title: "BASIC SERVICES",
      icon: Car,
      color: "from-blue-500/10 to-blue-600/10",
      services: [
        {
          name: "Quick Interior Clean",
          description:
            "1. Vacuum all interior carpets, mats and seats\n2. Clean interior surfaces with interior detailer\n3. Windows will also be cleaned",
          prices: {
            small: "$20 Small (Single cab/2 door)",
            large: "$30 Large (Double cab/4 door)",
            xlarge: "$40 X-Large (3 row cab)",
          },
        },
        {
          name: "Detailed Wash + Wax",
          description:
            "Protection lasts 2-4 weeks\n1. Clean fenders, exhaust tips, wheels & tires\n2. Pre rinse and pre-foam/prewash\n3. Detail clean crevices, emblems and logos\n4. Hand wash vehicle\n5. Dry with microfiber towels\n6. Clean exterior and interior glass\n7. Clean door jambs\n8. Dress tires & trim\n9. Apply wax",
          prices: {
            small: "$60 Small (Mini Coupe/Motorcycle)",
            medium: "$80 Medium (Sedan/Small Truck)",
            large: "$90 Large (Truck/Supercar)",
            xlarge: "$100 X-Large (Minivan/Dually/Lifted Truck/Full Size SUV)",
          },
        },
      ],
    },
    {
      level: 2,
      title: "PREMIUM SERVICES",
      icon: Star,
      color: "from-blue-600/10 to-blue-700/10",
      services: [
        {
          name: "Basic Interior Detail",
          description:
            "1. Vacuum all interior carpets, mats and seats\n2. Clean interior surfaces\n3. Apply protectant on interior surfaces\n4. Leather seats cleaned and conditioned\n5. Clean and dress mats\n6. Windows cleaned\n7. Clean door jambs",
          prices: {
            small: "$80 Small (Single cab/2 door)",
            large: "$100 Large (Double cab/4 door)",
            xlarge: "$120 X-Large (3 row cab)",
          },
        },
        {
          name: "Basic Detail",
          description: "Detailed exterior wash + wax + Basic interior detail",
          prices: {
            small: "$100 Small (Mini Coupe/Motorcycle)",
            medium: "$120 Medium (Sedan/Small Truck)",
            large: "$140 Large (Truck/Supercar)",
            xlarge: "$160 X-Large (Minivan/Dually/Lifted Truck/Full Size SUV)",
          },
        },
        {
          name: "Detailed Wash + Sealant",
          description:
            "Protection lasts 3 months\n1. Clean fenders, exhaust tips, wheels & tires\n2. Pre rinse and pre-foam/prewash\n3. Detail clean crevices, emblems and logos\n4. Hand wash vehicle\n5. Dry with microfiber towels\n6. Clean exterior and interior glass\n7. Clean door jambs\n8. Dress tires & trim\n9. Apply sealant to all surfaces",
          prices: {
            small: "$60 Small (Mini Coupe/Motorcycle)",
            medium: "$90 Medium (Sedan/Small Truck)",
            large: "$110 Large (Truck/Supercar)",
            xlarge: "$130 X-Large (Minivan/Dually/Lifted Truck/Full Size SUV)",
          },
        },
      ],
    },
    {
      level: 3,
      title: "PROFESSIONAL SERVICES",
      icon: Sparkles,
      color: "from-blue-700/10 to-blue-800/10",
      services: [
        {
          name: "Full Interior Detailed Clean",
          description:
            "1. Remove all items\n2. Thorough vacuum including trunk\n3. Pet hair removal if needed\n4. Steam clean\n5. Shampoo and extract carpet and upholstery\n6. Protect carpet and upholstery\n7. Mats cleaned and dressed\n8. Clean and detail dashboard, center console, door panels, headliner\n9. Protect all surfaces\n10. Leather seats cleaned & conditioned\n11. Clean windows and mirrors\n12. Remove stains from headliner",
          prices: {
            small: "$120 Small (Single cab/2 door)",
            large: "$150 Large (Double cab/4 door)",
            xlarge: "$170 X-Large (3 row cab)",
          },
          optional: "Optional +$70 Seat, center console, seatbelt and emblem removal for extreme detailed cleaning",
        },
        {
          name: "Full Exterior Wash Package",
          description:
            "Detailed exterior wash + iron decontamination + tar removal + clay bar + sealant\n1. Clean fenders, exhaust tips, wheels & tires\n2. Pre rinse and pre-foam/prewash\n3. Detail clean crevices, emblems and logos\n4. Hand wash vehicle\n5. Dry with microfiber towels\n6. Clean exterior and interior glass\n7. Clean door jambs\n8. Dress tires & trim\n9. Tar removal\n10. Iron decontamination\n11. Clay bar (removes above surface paint defects)\n12. Apply sealant to all surfaces",
          prices: {
            small: "$80 Small (Mini Coupe/Motorcycle)",
            medium: "$120 Medium (Sedan/Small Truck)",
            large: "$140 Large (Truck/Supercar)",
            xlarge: "$160 X-Large (Minivan/Dually/Lifted Truck/Full Size SUV)",
          },
        },
        {
          name: "Full Detail",
          description: "Full exterior wash package + Full interior detailed clean",
          prices: {
            small: "$160 Small (Mini Coupe/Motorcycle)",
            medium: "$300 Medium (Sedan/Small Truck)",
            large: "$320 Large (Truck/Supercar)",
            xlarge: "$350 X-Large (Minivan/Dually/Lifted Truck/SUV)",
          },
          optional: "Optional +$75 Seat, center console, seatbelt and emblem removal for extreme detailed cleaning",
        },
      ],
    },
    {
      level: 4,
      title: "PREMIUM MAINTENANCE & ADD-ONS",
      icon: Crown,
      color: "from-blue-800/10 to-blue-900/10",
      services: [
        {
          name: "Premium Maintenance",
          description:
            "2+ details a month required\n\nDetailed exterior wash + wax:\n✅ No scratch hand wash\n✅ Gas cap compartment cleaned\n✅ Wheel and exhaust tip cleaning\n✅ Synthetic spray wax\n✅ Tires and trim dressed\n✅ Fender cleaning\n✅ Bed cleaning\n\nBasic interior detail:\n✅ Vacuum all loose debris\n✅ Clean dash, doors and center console\n✅ Glass cleaning\n✅ Leather dressing/conditioner\n✅ Interior protectant\n✅ Floor mat cleaning and dressing",
          prices: {
            small: "$70 Small (Coupe/Motorcycle)",
            medium: "$90 Medium (Sedan/Small Truck)",
            large: "$110 Large (Truck/Supercar)",
            xlarge: "$130 XL (Minivan/Dually/Lifted Truck/Full Size SUV)",
          },
        },
        {
          name: "Polishing Services",
          description: "Professional paint correction and polishing",
          prices: {
            "1step_small": "1 Step Polish - $50 Small (Mini Coupe/Motorcycle)",
            "1step_medium": "1 Step Polish - $100 Medium (Sedan/Small Truck)",
            "1step_large": "1 Step Polish - $150 Large (Truck/Supercar)",
            "1step_xl": "1 Step Polish - $200 XL (Van/Diesel/Lifted truck/Full SUV)",
            "2step_small": "2 Step Polish (Compound & Polish) - $100 Small",
            "2step_medium": "2 Step Polish - $200 Medium",
            "2step_large": "2 Step Polish - $300 Large",
            "2step_xl": "2 Step Polish - $400 XL",
          },
        },
        {
          name: "Interior Add-ons",
          description: "Additional interior services (Need full detail or full interior)",
          prices: {
            shampoo: "Shampoo/Steam Clean - $60",
            pet_hair: "Pet Hair Removal - $30",
            smoke_odor: "Smoke/Odor Removal - $65 (Includes Ozium treatment & cabin air filter replacement)",
          },
        },
        {
          name: "Exterior Add-ons",
          description: "Professional exterior enhancement services",
          prices: {
            engine: "Engine Detail - $50",
            headlight: "Headlight Restoration/Polish - $50",
            underbody: "Full Underbody Detail - $150-$200",
            spray_wax: "Spray Wax - $20",
            sealant: "Sealant - $40",
            decon: "Chemical Decontamination (Iron & Tar) - $30",
            clay_small: "Clay Bar - $40 Small",
            clay_medium: "Clay Bar - $50 Medium",
            clay_large: "Clay Bar - $60 Large",
            clay_xl: "Clay Bar - $70 X-Large",
            ceramic: "3-4 Year Ceramic Coating - $100",
            exhaust_wheel: "Exhaust Tip & Wheel Polish - $60",
          },
        },
      ],
    },
  ]

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="animate-fade-in">
            <h2 className="text-4xl sm:text-5xl font-bold text-blue-400 mb-6 text-balance">PACKAGES AND PRICING</h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto text-pretty leading-relaxed">
              Professional detailing services with transparent pricing. Choose the perfect package for your vehicle.
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto space-y-6">
          {levels.map((level) => (
            <div key={level.level} className="border border-gray-700 rounded-lg overflow-hidden bg-gray-900/50">
              <button
                onClick={() => toggleLevel(level.level)}
                className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 transition-all duration-300 flex items-center justify-between text-white"
              >
                <div className="flex items-center space-x-4">
                  <level.icon className="h-6 w-6" />
                  <span className="text-xl font-bold">LEVEL {level.level}</span>
                  <span className="text-lg">{level.title}</span>
                </div>
                {expandedLevel === level.level ? (
                  <ChevronUp className="h-6 w-6" />
                ) : (
                  <ChevronDown className="h-6 w-6" />
                )}
              </button>

              {expandedLevel === level.level && (
                <div className="p-6 space-y-8">
                  {level.services.map((service, index) => (
                    <div key={index} className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
                      <h4 className="text-xl font-semibold text-blue-300 mb-4">{service.name}</h4>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="text-sm font-medium text-gray-400 mb-2 uppercase tracking-wide">
                            Service Details
                          </h5>
                          <div className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">
                            {service.description}
                          </div>
                          {service.optional && (
                            <div className="mt-3 text-blue-400 text-sm font-medium">{service.optional}</div>
                          )}
                        </div>

                        <div>
                          <h5 className="text-sm font-medium text-gray-400 mb-2 uppercase tracking-wide">Pricing</h5>
                          <div className="space-y-2">
                            {Object.entries(service.prices).map(([key, price]) => (
                              <div
                                key={key}
                                className="flex items-center justify-between bg-gray-900/50 rounded px-3 py-2"
                              >
                                <span className="text-gray-300 text-sm">{price}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-gray-700">
                        <Button
                          onClick={scrollToContact}
                          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg transition-colors duration-300"
                        >
                          Book {service.name}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-blue-600/20 to-blue-800/20 rounded-lg p-6 border border-blue-500/30">
            <div className="flex items-center justify-center mb-4">
              <Shield className="h-8 w-8 text-blue-400 mr-3" />
              <h3 className="text-xl font-semibold text-blue-300">ESTIMATED TIME OF COMPLETION</h3>
            </div>
            <p className="text-gray-300 text-lg">1HR 30MINS</p>
            <p className="text-gray-400 text-sm mt-2">Prices vary depending on the condition of the vehicle</p>
          </div>
        </div>
      </div>
    </section>
  )
}
