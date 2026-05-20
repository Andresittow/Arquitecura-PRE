"use client"

import { CheckCircle2, XCircle, FileText, GitBranch, Server } from "lucide-react"

const adrs = [
  {
    id: "ADR-01",
    title: "Integracion Asincronica RNDC",
    icon: Server,
    color: "from-blue-500 to-cyan-500",
    context: "RNDC tiene tiempos de 3-30 seg. Esperar bloquea el sistema.",
    decision: "Encolar solicitudes y responder con estado intermedio. Worker procesa la cola.",
    positive: ["Mejor UX", "Sin bloqueos", "Mayor resiliencia"],
    negative: ["Inconsistencia temporal", "Manejo de rechazos"],
  },
  {
    id: "ADR-02",
    title: "Separar Confirmacion vs Validacion Legal",
    icon: GitBranch,
    color: "from-purple-500 to-pink-500",
    context: "Transportadores esperan minutos, pero la ley exige manifiesto antes de salir.",
    decision: "Dos eventos: 1) Confirmacion del flete, 2) Habilitacion del despacho (post-RNDC).",
    positive: ["Claridad legal", "Estados precisos", "Cumplimiento Decreto 1079"],
    negative: ["Complejidad de estados", "Gestion de fallos"],
  },
  {
    id: "ADR-03",
    title: "Arquitectura de Microservicios",
    icon: FileText,
    color: "from-emerald-500 to-green-500",
    context: "Componentes con cargas distintas: matching (picos), manifiestos (lento), seguimiento (frecuente).",
    decision: "3 microservicios independientes con DB propia, comunicacion via eventos.",
    positive: ["Escalabilidad independiente", "Aislamiento de fallos", "Flexibilidad tecnologica"],
    negative: ["Mayor complejidad operativa", "Consistencia eventual"],
  },
]

export function ADRsSection() {
  return (
    <section id="adrs" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 bg-accent/10 text-accent text-sm font-medium px-4 py-2 rounded-full mb-4 border border-accent/20">
            <FileText className="w-4 h-4" />
            ADRs
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Decisiones Arquitectonicas</h2>
        </div>

        {/* ADR Cards */}
        <div className="space-y-6">
          {adrs.map((adr) => (
            <div key={adr.id} className="bg-card/90 border border-border/50 rounded-2xl overflow-hidden">
              {/* Header */}
              <div className={`bg-gradient-to-r ${adr.color} px-6 py-4`}>
                <div className="flex items-center gap-3">
                  <adr.icon className="w-5 h-5 text-white" />
                  <span className="font-bold text-white">{adr.id}</span>
                  <span className="text-white/80">|</span>
                  <span className="text-white font-medium">{adr.title}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 grid md:grid-cols-3 gap-6">
                {/* Context */}
                <div>
                  <h4 className="text-xs font-bold text-muted-foreground uppercase mb-2">Contexto</h4>
                  <p className="text-sm text-foreground">{adr.context}</p>
                </div>

                {/* Decision */}
                <div>
                  <h4 className="text-xs font-bold text-primary uppercase mb-2">Decision</h4>
                  <p className="text-sm text-foreground font-medium">{adr.decision}</p>
                </div>

                {/* Consequences */}
                <div className="space-y-3">
                  <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-3 h-3 text-green-400" />
                      <span className="text-xs font-bold text-green-400">Beneficios</span>
                    </div>
                    <ul className="text-xs text-green-100/80 space-y-1">
                      {adr.positive.map((p, i) => <li key={i}>- {p}</li>)}
                    </ul>
                  </div>
                  <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <XCircle className="w-3 h-3 text-red-400" />
                      <span className="text-xs font-bold text-red-400">Retos</span>
                    </div>
                    <ul className="text-xs text-red-100/80 space-y-1">
                      {adr.negative.map((n, i) => <li key={i}>- {n}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
