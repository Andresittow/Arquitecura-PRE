"use client"

import { Zap, Server, Shield, Clock, AlertTriangle, ArrowLeftRight } from "lucide-react"

const qualityAttributes = [
  {
    icon: Zap,
    title: "Rendimiento",
    points: ["Minima latencia en matching", "Cache y procesamiento asincrono", "Respuesta rapida al usuario"],
    description: "El sistema debe responder en milisegundos para que el conductor vea las cargas disponibles sin esperas.",
    color: "text-yellow-400",
    border: "border-yellow-500/30",
  },
  {
    icon: Server,
    title: "Escalabilidad",
    points: ["Usuarios concurrentes masivos", "Crecimiento horizontal", "Picos de demanda"],
    description: "Durante temporadas altas, la plataforma puede recibir miles de solicitudes simultaneas.",
    color: "text-blue-400",
    border: "border-blue-500/30",
  },
  {
    icon: Clock,
    title: "Disponibilidad",
    points: ["Operacion 24/7", "Tolerancia a fallos", "Sin tiempo de inactividad"],
    description: "El transporte opera a toda hora. Una caida del sistema significa perdida de negocios.",
    color: "text-green-400",
    border: "border-green-500/30",
  },
  {
    icon: Shield,
    title: "Seguridad",
    points: ["Cumplimiento RNDC", "Trazabilidad legal", "Proteccion de datos"],
    description: "Toda operacion debe quedar registrada ante el Ministerio de Transporte por ley.",
    color: "text-purple-400",
    border: "border-purple-500/30",
  },
]

const functionalDrivers = [
  "Publicacion de cargas",
  "Registro de transportadores",
  "Postulacion al servicio",
  "Matching automatico",
  "Confirmacion del servicio",
  "Manifiesto electronico",
  "Seguimiento en tiempo real",
]

export function DriversSection() {
  return (
    <section id="drivers" className="py-20 bg-card/30 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px]" />

      <div className="container mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-medium px-4 py-2 rounded-full mb-4 border border-primary/20">
            <Zap className="w-4 h-4" />
            Drivers Arquitectonicos
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Atributos de Calidad</h2>
        </div>

        {/* Quality Attributes - 4 cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {qualityAttributes.map((attr) => (
            <div key={attr.title} className={`bg-card/80 border ${attr.border} rounded-2xl p-5`}>
              <attr.icon className={`w-8 h-8 ${attr.color} mb-3`} />
              <h3 className="text-lg font-bold text-foreground mb-2">{attr.title}</h3>
              <p className="text-xs text-muted-foreground mb-3">{attr.description}</p>
              <ul className="space-y-1">
                {attr.points.map((point, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className={attr.color}>-</span> {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Functional Drivers - compact */}
        <div className="bg-card/90 border border-border/50 rounded-2xl p-6 mb-12">
          <h3 className="text-lg font-bold text-foreground mb-2">Drivers Funcionales</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Estos son los flujos principales que el sistema debe soportar, desde que una empresa publica una carga hasta que el conductor completa la entrega.
          </p>
          <div className="flex flex-wrap gap-2">
            {functionalDrivers.map((driver, i) => (
              <span key={i} className="bg-muted/50 border border-border/50 text-sm px-4 py-2 rounded-full text-foreground">
                {i + 1}. {driver}
              </span>
            ))}
          </div>
        </div>

        {/* Tension - Simplified */}
        <div className="bg-gradient-to-br from-amber-950/50 to-orange-950/50 border border-amber-500/30 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle className="w-6 h-6 text-amber-400" />
            <h3 className="text-xl font-bold text-amber-100">Tension Arquitectonica</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-4 items-center mb-6">
            <div className="bg-card/60 rounded-xl p-4 text-center border border-green-500/30">
              <Zap className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <h4 className="font-bold text-foreground">Agilidad</h4>
              <p className="text-xs text-muted-foreground">Respuesta rapida al usuario</p>
            </div>

            <div className="flex justify-center">
              <div className="flex flex-col items-center gap-2">
                <ArrowLeftRight className="w-8 h-8 text-amber-400" />
                <span className="text-xs font-bold text-amber-400 bg-amber-500/20 px-3 py-1 rounded-full">VS</span>
              </div>
            </div>

            <div className="bg-card/60 rounded-xl p-4 text-center border border-red-500/30">
              <Shield className="w-8 h-8 text-red-400 mx-auto mb-2" />
              <h4 className="font-bold text-foreground">RNDC</h4>
              <p className="text-xs text-muted-foreground">Tiempos impredecibles</p>
            </div>
          </div>

          <div className="bg-card/60 rounded-xl p-4 border border-amber-500/20">
            <p className="text-amber-100/90 text-sm">
              <span className="text-amber-400 font-bold">Solucion:</span> Procesamiento <span className="text-primary font-semibold">asincronico</span> con <span className="text-accent font-semibold">consistencia eventual</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
