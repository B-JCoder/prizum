import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, Clock, Car, Sparkles, Shield } from "lucide-react"

export const metadata: Metadata = {
  title: "Paint Corrections & Ceramic Coatings - PRIZM DETAILING",
  description:
    "Professional paint correction, polishing, and ceramic coating services for long-term vehicle protection.",
}

export default function PaintCorrectionsPage() {
  const polishingServices = [
    {
      title: "1 Step Polishing (Polish)",
      description: "Light paint correction for minor imperfections",
      time: "2-4 hours",
      pricing: [
        { size: "Small (Mini Coupe/Motorcycle)", price: "$50" },
        { size: "Medium (Sedan/Small Truck)", price: "$100" },
        { size: "Large (Truck/Supercar)", price: "$150" },
        { size: "XL (Van/Diesel/Lifted truck/Full SUV)", price: "$200" },
      ],
    },
    {
      title: "2 Step Polishing (Compound & Polish)",
      description: "Heavy paint correction for scratches and swirl marks",
      time: "4-8 hours",
      pricing: [
        { size: "Small (Mini Coupe/Motorcycle)", price: "$100" },
        { size: "Medium (Sedan/Small Truck)", price: "$200" },
        { size: "Large (Truck/Supercar)", price: "$300" },
        { size: "XL (Van/Diesel/Lifted truck/Full SUV)", price: "$400" },
      ],
    },
  ]

  const exteriorServices = [
    {
      title: "Full Exterior Wash Package",
      description: "Detailed exterior wash + iron decontamination + tar removal + clay bar + sealant",
      time: "2-3 hours",
      services: [
        "Clean fenders, exhaust tips, wheels & tires",
        "Pre rinse and pre-foam/prewash",
        "Detail clean crevices, emblems and logos",
        "Hand wash vehicle",
        "Dry with microfiber towels",
        "Clean exterior and interior glass and windows",
        "Clean door jambs",
        "Dress tires",
        "Dress trim",
        "Tar removal",
        "Iron decontamination",
        "Clay bar (removes above surface paint defects)",
        "Apply sealant to all surfaces",
      ],
      pricing: [
        { size: "Small (Mini Coupe/Motorcycle)", price: "$80" },
        { size: "Medium (Sedan/Small Truck)", price: "$120" },
        { size: "Large (Truck/Supercar)", price: "$140" },
        { size: "X-Large (Minivan/Dually/Lifted Truck/SUV)", price: "$160" },
      ],
    },
  ]

  const specialtyServices = [
    { name: "Exhaust Tip and Wheel Polish", price: "$60" },
    { name: "Headlight Polishing", price: "$50" },
    { name: "3-4 Year Ceramic Coating", price: "$100" },
    { name: "Engine Detail", price: "$50" },
    { name: "Headlight Restoration/Polish", price: "$50" },
    { name: "Full Underbody Detail", price: "$150-$200" },
  ]

  const clayBarPricing = [
    { size: "Small (Mini Coupe/Motorcycle)", price: "$40" },
    { size: "Medium (Sedan/Small Truck)", price: "$50" },
    { size: "Large (Truck/Supercar)", price: "$60" },
    { size: "X-Large (Minivan/Dually/Lifted Truck/SUV)", price: "$70" },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            Paint Corrections & Ceramic Coatings
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Advanced paint restoration and long-term protection solutions to restore your vehicle's finish and provide
            lasting protection.
          </p>
        </div>
      </section>

      {/* Paint Correction Services */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-blue-500 mr-3" />
            Paint Correction Services
          </h2>
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {polishingServices.map((service, index) => (
              <Card
                key={index}
                className="bg-gray-900 border-gray-800 hover:border-blue-500 transition-all duration-300"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">Paint Correction</Badge>
                    <div className="flex items-center text-gray-400">
                      <Clock className="w-4 h-4 mr-1" />
                      <span className="text-sm">{service.time}</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl text-white">{service.title}</CardTitle>
                  <CardDescription className="text-gray-400">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-white">Pricing:</h4>
                    <div className="space-y-2">
                      {service.pricing.map((price, priceIndex) => (
                        <div key={priceIndex} className="flex justify-between items-center bg-gray-800 rounded-lg p-3">
                          <div className="flex items-center">
                            <Car className="w-4 h-4 text-blue-500 mr-2" />
                            <span className="text-sm text-gray-300">{price.size}</span>
                          </div>
                          <span className="font-bold text-blue-400">{price.price}</span>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                      <a href="tel:2144828396">Book This Service</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Exterior Wash Package */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12 flex items-center justify-center">
              <Shield className="w-8 h-8 text-blue-500 mr-3" />
              Premium Exterior Package
            </h2>
            {exteriorServices.map((service, index) => (
              <Card
                key={index}
                className="bg-gray-900 border-gray-800 hover:border-blue-500 transition-all duration-300"
              >
                <CardHeader>
                  <CardTitle className="text-2xl text-white">{service.title}</CardTitle>
                  <CardDescription className="text-gray-400">{service.description}</CardDescription>
                  <div className="flex items-center text-gray-400">
                    <Clock className="w-4 h-4 mr-1" />
                    <span className="text-sm">{service.time}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid lg:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-white mb-3">Services Included:</h4>
                      <ul className="space-y-2">
                        {service.services.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start text-gray-300">
                            <CheckCircle className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-3">Pricing:</h4>
                      <div className="space-y-2">
                        {service.pricing.map((price, priceIndex) => (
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
                      <Button className="w-full mt-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                        <a href="tel:2144828396">Book This Package</a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Specialty Services */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-xl text-white">Specialty Services</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {specialtyServices.map((service, index) => (
                    <div key={index} className="flex justify-between items-center bg-gray-800 rounded-lg p-3">
                      <span className="text-gray-300">{service.name}</span>
                      <span className="font-bold text-blue-400">{service.price}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-xl text-white">Clay Bar Service</CardTitle>
                <CardDescription className="text-gray-400">
                  Removes above surface paint defects and contaminants
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {clayBarPricing.map((price, index) => (
                    <div key={index} className="flex justify-between items-center bg-gray-800 rounded-lg p-3">
                      <div className="flex items-center">
                        <Car className="w-4 h-4 text-blue-500 mr-2" />
                        <span className="text-sm text-gray-300">{price.size}</span>
                      </div>
                      <span className="font-bold text-blue-400">{price.price}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
