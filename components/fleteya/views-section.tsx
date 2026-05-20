"use client"

import Image from "next/image"
import { useState } from "react"
import { ImageIcon, Layers, GitBranch, Server, Code, Cloud } from "lucide-react"
import { cn } from "@/lib/utils"

const views = [
  {
    id: "functional",
    name: "Funcional",
    icon: Layers,
    diagram: "Casos de Uso",
    image: "/Casos de Uso.png",
    imageAlt: "Diagrama de casos de uso",
    color: "from-blue-500 to-cyan-500",
    border: "border-blue-500/30",
    points: [
      "Interaccion empresas - transportadores",
      "Publicacion y postulacion",
      "Matching y confirmacion",
      "Generacion de manifiestos",
    ],
  },
  {
    id: "logical",
    name: "Logica",
    icon: GitBranch,
    diagram: "Microservicios",
    image: "/Vista lógica.jpeg",
    imageAlt: "Diagrama de vista lógica",
    color: "from-purple-500 to-pink-500",
    border: "border-purple-500/30",
    points: [
      "Database per Service",
      "MS Matching de Carga",
      "MS Gestion de Usuarios",
      "MS RNDC (Manifiestos)",
    ],
  },
  {
    id: "process",
    name: "Procesos",
    icon: Server,
    diagram: "Flujo de Eventos",
    image: "/Vista de Procesos.jpeg",
    imageAlt: "Diagrama de vista de procesos",
    color: "from-green-500 to-emerald-500",
    border: "border-green-500/30",
    points: [
      "Procesamiento asincronico",
      "Coreografia de eventos",
      "Bus de mensajeria",
      "Worker independiente RNDC",
    ],
  },
  {
    id: "development",
    name: "Desarrollo",
    icon: Code,
    diagram: "Paquetes",
    image: "/Vista de Desarrollo.jpeg",
    imageAlt: "Diagrama de vista de desarrollo",
    color: "from-orange-500 to-yellow-500",
    border: "border-orange-500/30",
    points: [
      "Clean Architecture",
      "Separacion por dominios",
      "Repositorios independientes",
      "Desarrollo paralelo",
    ],
  },
  {
    id: "physical",
    name: "Fisica",
    icon: Cloud,
    diagram: "Despliegue Cloud",
    image: "/Vista Física.jpeg",
    imageAlt: "Diagrama de vista física",
    color: "from-cyan-500 to-blue-500",
    border: "border-cyan-500/30",
    points: [
      "Frontend en Edge (Vercel)",
      "Backend en AWS VPC",
      "Broker de eventos",
      "Escalabilidad horizontal",
    ],
  },
]

export function ViewsSection() {
  const [activeView, setActiveView] = useState("functional")
  const currentView = views.find((v) => v.id === activeView) || views[0]

  return (
    <section id="views" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 bg-accent/10 text-accent text-sm font-medium px-4 py-2 rounded-full mb-4 border border-accent/20">
            <Layers className="w-4 h-4" />
            Modelo 4+1
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Vistas Arquitectonicas</h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {views.map((view) => (
            <button
              key={view.id}
              onClick={() => setActiveView(view.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
                activeView === view.id
                  ? `bg-gradient-to-r ${view.color} text-white`
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              )}
            >
              <view.icon className="w-4 h-4" />
              {view.name}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 gap-8 max-w-5xl mx-auto">
          {/* Points */}
          <div className={`bg-card/90 border ${currentView.border} rounded-2xl p-8`}>
            <div className="flex flex-col gap-4 mb-8 md:flex-row md:items-center">
              <div className={`p-4 bg-gradient-to-br ${currentView.color} rounded-2xl`}>
                <currentView.icon className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-3xl md:text-4xl font-bold text-foreground">Vista {currentView.name}</h3>
                <p className="text-base md:text-lg text-muted-foreground">{currentView.diagram}</p>
              </div>
            </div>

            <ul className="space-y-4">
              {currentView.points.map((point, i) => (
                <li key={i} className="flex items-center gap-4 bg-muted/30 rounded-2xl px-5 py-4">
                  <div className={`w-8 h-8 bg-gradient-to-br ${currentView.color} rounded-2xl flex items-center justify-center text-sm font-bold text-white`}>
                    {i + 1}
                  </div>
                  <span className="text-lg md:text-xl text-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Diagram Placeholder */}
          <div className={`bg-card/90 border ${currentView.border} rounded-2xl p-8`}>
            <h4 className="text-base md:text-lg font-bold text-foreground mb-5 uppercase tracking-wider">Diagrama</h4>
            <div className={`border-2 border-dashed ${currentView.border} rounded-3xl overflow-hidden p-4 bg-muted/5`}>
              <div className="relative h-[520px] w-full rounded-3xl overflow-hidden border border-border bg-muted/10">
                <Image
                  src={currentView.image}
                  alt={currentView.imageAlt}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <p className="text-lg text-muted-foreground text-center mt-6">
                {currentView.diagram}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
