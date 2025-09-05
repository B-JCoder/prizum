import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Shield, Paintbrush } from "lucide-react"

export const metadata: Metadata = {
  title: "Services - PRIZM DETAILING",
  description:
    "Professional car detailing services in Dallas and Frisco. Interior cleaning, exterior detailing, ceramic coatings, and paint correction.",
}

export default function ServicesPage() {
  const serviceCategories = [
    {
      title: "Detail Packages",
      description: "Comprehensive interior and exterior detailing packages for every vehicle type and budget.",
      icon: Sparkles,
      href: "/services/detail-packages",
      features: ["Basic Interior Detail", "Full Interior Clean", "Complete Detail Packages", "Exterior Wash & Wax"],
    },
    {
      title: "Maintenance",
      description: "Regular maintenance services to keep your vehicle looking pristine year-round.",
      icon: Shield,
      href: "/services/maintenance",
      features: ["Quick Interior Clean", "Wash & Wax", "Sealant Protection", "Regular Upkeep"],
    },
    {
      title: "Paint Corrections & Ceramic Coatings",
      description: "Advanced paint restoration and long-term protection solutions for your vehicle.",
      icon: Paintbrush,
      href: "/services/paint-corrections-ceramic-coatings",
      features: ["Paint Polishing", "Scratch Removal", "Ceramic Coating", "Headlight Restoration"],
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            Our Services
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Professional mobile car detailing services in Dallas and Frisco. We bring premium detailing to your driveway
            with comprehensive packages designed to make your car look brand new.
          </p>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {serviceCategories.map((category, index) => {
              const IconComponent = category.icon
              return (
                <Card
                  key={index}
                  className="bg-gray-900 border-gray-800 hover:border-blue-500 transition-all duration-300 group"
                >
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl text-white mb-2">{category.title}</CardTitle>
                    <CardDescription className="text-gray-400">{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-6">
                      {category.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-300">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link href={category.href}>
                      <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white group">
                        Learn More
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-900/20 to-blue-800/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Vehicle?</h2>
          <p className="text-gray-300 mb-8">
            Contact us today to schedule your premium detailing service and experience the PRIZM difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
            >
              <a href="tel:2144828396">Call (214) 482-8396</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white bg-transparent"
            >
              <Link href="/#contact">Get Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
