"use client"

import { useState } from "react"
import { Shuffle, Radio, Plug, ChevronLeft, ChevronRight, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

const patterns = [
  {
    id: "strategy",
    name: "Strategy",
    icon: Shuffle,
    where: "Servicio de Matching",
    color: "from-violet-500 to-purple-500",
    what: "Diferentes algoritmos de asignacion (cercania, disponibilidad, prioridad).",
    why: "Modificar logica sin afectar estructura principal.",
  },
  {
    id: "observer",
    name: "Observer",
    icon: Radio,
    where: "Bus de Eventos",
    color: "from-blue-500 to-cyan-500",
    what: "Comunicacion asincronica entre microservicios via eventos.",
    why: "Desacoplamiento y escalabilidad entre servicios.",
  },
  {
    id: "adapter",
    name: "Adapter",
    icon: Plug,
    where: "Integracion RNDC",
    color: "from-emerald-500 to-green-500",
    what: "Aislamiento de la logica interna del sistema externo RNDC.",
    why: "Manejar cambios del RNDC sin afectar otros componentes.",
  },
]

export function PatternsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const next = () => setCurrentIndex((prev) => (prev + 1) % patterns.length)
  const prev = () => setCurrentIndex((prev) => (prev - 1 + patterns.length) % patterns.length)
  const current = patterns[currentIndex]

  return (
    <section id="patterns" className="py-20 bg-card/30 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-medium px-4 py-2 rounded-full mb-4 border border-primary/20">
            <Sparkles className="w-4 h-4" />
            GoF Patterns
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Patrones de Diseno</h2>
        </div>

        {/* Pattern Selector */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {patterns.map((pattern, i) => (
            <button
              key={pattern.id}
              onClick={() => setCurrentIndex(i)}
              className={cn(
                "p-5 rounded-xl border text-left transition-all",
                currentIndex === i
                  ? `bg-gradient-to-br ${pattern.color} border-transparent text-white`
                  : "bg-card/80 border-border/50 hover:border-primary/30"
              )}
            >
              <pattern.icon className={cn("w-6 h-6 mb-2", currentIndex === i ? "text-white" : "text-primary")} />
              <h3 className={cn("font-bold", currentIndex === i ? "text-white" : "text-foreground")}>
                {pattern.name}
              </h3>
              <p className={cn("text-sm", currentIndex === i ? "text-white/80" : "text-muted-foreground")}>
                {pattern.where}
              </p>
            </button>
          ))}
        </div>

        {/* Detail Card */}
        <div className={`bg-card/90 border border-border/50 rounded-2xl p-6 md:p-8`}>
          <div className="flex items-center gap-4 mb-6">
            <div className={`p-3 bg-gradient-to-br ${current.color} rounded-xl`}>
              <current.icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground">{current.name} Pattern</h3>
              <p className="text-muted-foreground">{current.where}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-muted/30 rounded-xl p-5 border border-border/50">
              <h4 className="text-sm font-bold text-primary mb-2 uppercase">Que hace</h4>
              <p className="text-foreground">{current.what}</p>
            </div>
            <div className={`bg-gradient-to-br ${current.color} rounded-xl p-5`}>
              <h4 className="text-sm font-bold text-white/80 mb-2 uppercase">Beneficio</h4>
              <p className="text-white font-medium">{current.why}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border/50">
            <button onClick={prev} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
              <ChevronLeft className="w-5 h-5" /> Anterior
            </button>
            <div className="flex gap-2">
              {patterns.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={cn("h-2 rounded-full transition-all", currentIndex === i ? `w-6 bg-gradient-to-r ${current.color}` : "w-2 bg-muted-foreground/30")}
                />
              ))}
            </div>
            <button onClick={next} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
              Siguiente <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
