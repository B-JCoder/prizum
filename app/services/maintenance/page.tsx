import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, Clock, Car, Shield } from "lucide-react"

export const metadata: Metadata = {
  title: "Maintenance Services - PRIZM DETAILING",
  description:
    "Regular car maintenance services including wash & wax, sealant protection, and basic detailing packages.",
}

export default function MaintenancePage() {
  const maintenancePackages = [
    {
      title: "Detailed Wash + Wax",
      description: "Protection lasts 2-4 weeks",
      time: "1-1.5 hours",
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
        "Apply wax",
      ],
      pricing: [
        { size: "Small (Mini Coupe/Motorcycle)", price: "$60" },
        { size: "Medium (Sedan/Small Truck)", price: "$80" },
        { size: "Large (Truck/Supercar)", price: "$90" },
        { size: "X-Large (Minivan/Dually/Lifted Truck/SUV)", price: "$100" },
      ],
    },
    {
      title: "Detailed Wash + Sealant",
      description: "Protection lasts 3 months",
      time: "1.5-2 hours",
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
        "Apply sealant to all surfaces",
      ],
      pricing: [
        { size: "Small (Mini Coupe/Motorcycle)", price: "$60" },
        { size: "Medium (Sedan/Small Truck)", price: "$90" },
        { size: "Large (Truck/Supercar)", price: "$110" },
        { size: "X-Large (Minivan/Dually/Lifted Truck/SUV)", price: "$130" },
      ],
    },
    {
      title: "Basic Detail Package",
      description: "Detailed exterior wash + wax + basic interior detail",
      time: "2-2.5 hours",
      services: ["Complete detailed exterior wash + wax", "Basic interior detail", "Interior and exterior protection"],
      pricing: [
        { size: "Small (Mini Coupe/Motorcycle)", price: "$100" },
        { size: "Medium (Sedan/Small Truck)", price: "$120" },
        { size: "Large (Truck/Supercar)", price: "$140" },
        { size: "X-Large (Minivan/Dually/Lifted Truck/SUV)", price: "$160" },
      ],
    },
  ]

  const addOnServices = [
    {
      category: "Interior Add-ons",
      services: [
        { name: "Shampoo/Steam Clean", price: "$60" },
        { name: "Pet Hair Removal", price: "$30" },
        { name: "Smoke/Odor Removal", price: "$65", note: "Includes Ozium treatment & cabin air filter replacement" },
      ],
    },
    {
      category: "Exterior Add-ons",
      services: [
        { name: "Spray Wax", price: "$20" },
        { name: "Sealant", price: "$40" },
        { name: "Chemical Decontamination (iron and tar)", price: "$30" },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            Maintenance Services
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Regular maintenance packages to keep your vehicle looking pristine year-round with professional wash, wax,
            and protection services.
          </p>
        </div>
      </section>

      {/* Maintenance Packages */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Regular Maintenance Packages</h2>
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {maintenancePackages.map((pkg, index) => (
              <Card
                key={index}
                className="bg-gray-900 border-gray-800 hover:border-blue-500 transition-all duration-300"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                      <Shield className="w-3 h-3 mr-1" />
                      {pkg.description}
                    </Badge>
                    <div className="flex items-center text-gray-400">
                      <Clock className="w-4 h-4 mr-1" />
                      <span className="text-sm">{pkg.time}</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl text-white">{pkg.title}</CardTitle>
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

                    <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                      <a href="tel:2144828396">Book This Service</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Add-on Services */}
          <div className="grid md:grid-cols-2 gap-8">
            {addOnServices.map((category, index) => (
              <Card key={index} className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-xl text-white">{category.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {category.services.map((service, serviceIndex) => (
                      <div key={serviceIndex} className="flex justify-between items-start bg-gray-800 rounded-lg p-3">
                        <div>
                          <span className="text-gray-300">{service.name}</span>
                          {service.note && <p className="text-xs text-gray-500 mt-1">{service.note}</p>}
                        </div>
                        <span className="font-bold text-blue-400">{service.price}</span>
                      </div>
                    ))}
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
