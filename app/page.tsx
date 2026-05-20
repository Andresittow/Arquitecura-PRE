import { Navigation } from "@/components/fleteya/navigation"
import { HeroSection } from "@/components/fleteya/hero-section"
import { DriversSection } from "@/components/fleteya/drivers-section"
import { ArchitectureSection } from "@/components/fleteya/architecture-section"
import { ViewsSection } from "@/components/fleteya/views-section"
import { PatternsSection } from "@/components/fleteya/patterns-section"
import { ADRsSection } from "@/components/fleteya/adrs-section"
import { ConclusionsSection } from "@/components/fleteya/conclusions-section"
import { Truck } from "lucide-react"

export default function FleteYaPresentation() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <DriversSection />
      <ArchitectureSection />
      <ViewsSection />
      <PatternsSection />
      <ADRsSection />
      <ConclusionsSection />
      
      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg">
                <Truck className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-bold text-foreground">FleteYa</p>
                <p className="text-sm text-muted-foreground">Arquitectura de Software</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm text-muted-foreground">
                Universidad Cooperativa de Colombia
              </p>
              <p className="text-sm text-muted-foreground">
                San Juan de Pasto • 2026
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border text-center">
            <p className="text-sm text-muted-foreground">
              Tatiana Torres • Juan Patiño • Gabriel Narvaez • Andres Chacua
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
