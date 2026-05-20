"use client"

import { BookOpen, Lightbulb, GraduationCap } from "lucide-react"

const lessons = [
  {
    title: "Microservicios vs Monolito",
    point: "Resolvio escalabilidad, pero creo consistencia eventual y trazabilidad distribuida.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Sincrono vs Asincronico",
    point: "No podemos controlar RNDC, pero si evitar que su incertidumbre afecte al usuario.",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Decisiones Arquitectonicas",
    point: "No elegir el patron mas moderno, sino el que resuelve el problema concreto.",
    color: "from-emerald-500 to-green-500",
  },
]

const keywords = ["Microservicios", "RNDC", "Pub/Sub", "Consistencia Eventual", "Event-Driven", "Clean Architecture"]

const references = [
  { author: "Bass et al.", year: "2012", title: "Software Architecture in Practice" },
  { author: "Newman", year: "2015", title: "Building Microservices" },
  { author: "Gamma et al.", year: "1994", title: "Design Patterns" },
]

export function ConclusionsSection() {
  return (
    <section id="conclusions" className="py-20 bg-card/30 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-medium px-4 py-2 rounded-full mb-4 border border-primary/20">
            <GraduationCap className="w-4 h-4" />
            Reflexiones
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Conclusiones</h2>
        </div>

        {/* Main Quote */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-6 text-center">
            <p className="text-white font-medium text-lg">
              La restriccion del RNDC no es un detalle tecnico, sino la pieza que <span className="font-bold">condiciona todas las demas decisiones</span>.
            </p>
          </div>
        </div>

        {/* Key Lessons */}
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {lessons.map((lesson, i) => (
            <div key={i} className="bg-card/80 border border-border/50 rounded-xl p-5">
              <div className={`p-2 bg-gradient-to-br ${lesson.color} rounded-lg w-fit mb-3`}>
                <Lightbulb className="w-4 h-4 text-white" />
              </div>
              <h3 className="font-bold text-foreground mb-2">{lesson.title}</h3>
              <p className="text-sm text-muted-foreground">{lesson.point}</p>
            </div>
          ))}
        </div>

        {/* Keywords */}
        <div className="bg-card/90 border border-border/50 rounded-xl p-6 mb-12">
          <h3 className="text-center font-bold text-foreground mb-4">Conceptos Aplicados</h3>
          <div className="flex flex-wrap justify-center gap-2">
            {keywords.map((kw) => (
              <span key={kw} className="bg-muted/50 border border-border/50 text-sm px-4 py-2 rounded-full text-foreground">
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* References */}
        <div className="max-w-xl mx-auto">
          <div className="flex items-center gap-2 justify-center mb-4">
            <BookOpen className="w-4 h-4 text-primary" />
            <h3 className="font-bold text-foreground">Referencias</h3>
          </div>
          <div className="bg-card/80 border border-border/50 rounded-xl divide-y divide-border/50">
            {references.map((ref, i) => (
              <div key={i} className="px-5 py-3">
                <p className="text-foreground font-medium text-sm">{ref.title}</p>
                <p className="text-xs text-muted-foreground">{ref.author} ({ref.year})</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
