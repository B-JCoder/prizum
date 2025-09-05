import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, Clock, Car } from "lucide-react"

export const metadata: Metadata = {
  title: "Detail Packages - PRIZM DETAILING",
  description:
    "Comprehensive car detailing packages including basic interior detail, full interior clean, and complete detail packages.",
}

export default function DetailPackagesPage() {
  const packages = [
    {
      level: "Level 1",
      title: "Quick Interior Clean",
      description: "Basic interior maintenance for regular upkeep",
      time: "30-45 mins",
      services: [
        "Vacuum all interior carpets, mats and seats",
        "Clean interior surfaces with interior detailer",
        "Windows cleaned",
      ],
      pricing: [
        { size: "Small (Single cab/2 door)", price: "$20" },
        { size: "Large (Double cab/4 door)", price: "$30" },
        { size: "X-Large (3 row cab)", price: "$40" },
      ],
    },
    {
      level: "Level 2",
      title: "Basic Interior Detail",
      description: "Comprehensive interior cleaning and protection",
      time: "1-1.5 hours",
      services: [
        "Vacuum all interior carpets, mats and seats",
        "Clean interior surfaces",
        "Apply protectant on interior surfaces",
        "Leather seats cleaned and conditioned",
        "Clean and dress mats",
        "Windows cleaned",
        "Clean door jambs",
      ],
      pricing: [
        { size: "Small (Single cab/2 door)", price: "$80" },
        { size: "Large (Double cab/4 door)", price: "$100" },
        { size: "X-Large (3 row cab)", price: "$120" },
      ],
    },
    {
      level: "Level 3",
      title: "Full Interior Detailed Clean",
      description: "Deep interior restoration with steam cleaning",
      time: "2-3 hours",
      services: [
        "Remove all items",
        "Thorough vacuum including trunk",
        "Pet hair removal if needed",
        "Steam clean and shampoo carpets & upholstery",
        "Protect carpet and upholstery",
        "Mats cleaned and dressed",
        "Detail dashboard, console, door panels, headliner",
        "Protect all surfaces",
        "Leather seats cleaned & conditioned",
        "Clean windows and mirrors",
        "Remove stains from headliner",
      ],
      pricing: [
        { size: "Small (Single cab/2 door)", price: "$120" },
        { size: "Large (Double cab/4 door)", price: "$150" },
        { size: "X-Large (3 row cab)", price: "$170" },
      ],
      optional: "Seat, center console, seatbelt and emblem removal for extreme detailed cleaning (+$70)",
    },
    {
      level: "Level 4",
      title: "Full Detail Package",
      description: "Complete interior and exterior transformation",
      time: "4-6 hours",
      services: ["Full exterior wash package", "Full interior detailed clean", "Complete vehicle transformation"],
      pricing: [
        { size: "Mini Coupe/Motorcycle", price: "$160" },
        { size: "Medium (Sedan/Small Truck)", price: "$300" },
        { size: "Large (Truck/Supercar)", price: "$320" },
        { size: "X-Large (Minivan/Dually/Lifted Truck/SUV)", price: "$350" },
      ],
      optional: "Seat, center console, seatbelt and emblem removal for extreme detailed cleaning (+$75)",
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            Detail Packages
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Comprehensive detailing packages designed to restore and protect your vehicle's interior and exterior.
          </p>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {packages.map((pkg, index) => (
              <Card
                key={index}
                className="bg-gray-900 border-gray-800 hover:border-blue-500 transition-all duration-300"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">{pkg.level}</Badge>
                    <div className="flex items-center text-gray-400">
                      <Clock className="w-4 h-4 mr-1" />
                      <span className="text-sm">{pkg.time}</span>
                    </div>
                  </div>
                  <CardTitle className="text-2xl text-white">{pkg.title}</CardTitle>
                  <CardDescription className="text-gray-400">{pkg.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Services */}
                    <div>
                      <h4 className="font-semibold text-white mb-3">Services Included:</h4>
                      <ul className="space-y-2">
                        {pkg.services.map((service, serviceIndex) => (
                          <li key={serviceIndex} className="flex items-start text-gray-300">
                            <CheckCircle className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{service}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Pricing */}
                    <div>
                      <h4 className="font-semibold text-white mb-3">Pricing:</h4>
                      <div className="space-y-2">
                        {pkg.pricing.map((price, priceIndex) => (
                          <div
                            key={priceIndex}
                            className="flex justify-between items-center bg-gray-800 rounded-lg p-3"
                          >
                            <div className="flex items-center">
                              <Car className="w-4 h-4 text-blue-500 mr-2" />
                              <span className="text-sm text-gray-300">{price.size}</span>
                            </div>
                            <span className="font-bold text-blue-400">{price.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Optional Services */}
                    {pkg.optional && (
                      <div className="bg-blue-900/20 rounded-lg p-4">
                        <h4 className="font-semibold text-blue-400 mb-2">Optional Add-on:</h4>
                        <p className="text-sm text-gray-300">{pkg.optional}</p>
                      </div>
                    )}

                    <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                      <a href="tel:2144828396">Book This Package</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
