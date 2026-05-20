"use client"

import { Truck, Building2 } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 container mx-auto px-6 py-16 text-center">
        {/* Institution */}
        <div className="inline-flex items-center gap-3 bg-card/80 backdrop-blur-md border border-border/50 rounded-full px-6 py-3 mb-4">
          <Building2 className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-foreground">Universidad Cooperativa de Colombia</span>
        </div>
        <p className="text-muted-foreground text-sm mb-12">San Juan de Pasto - Abril 2026</p>

        {/* Logo + Title */}
        <div className="relative inline-block mb-6">
          <div className="absolute inset-0 bg-primary/30 rounded-3xl blur-xl animate-pulse" />
          <div className="relative p-5 bg-gradient-to-br from-primary to-primary/80 rounded-3xl">
            <Truck className="w-16 h-16 text-primary-foreground" />
          </div>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold mb-4">
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">FleteYa</span>
        </h1>
        <p className="text-2xl md:text-3xl text-foreground/70 mb-16">
          Arquitectura de Software
        </p>

        {/* Team */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {["Tatiana Torres", "Juan Patino", "Gabriel Narvaez", "Andres Chacua"].map((name) => (
            <div key={name} className="flex items-center gap-2 bg-card/60 border border-border/50 rounded-full px-5 py-2.5">
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent" />
              <span className="text-sm font-medium text-foreground">{name}</span>
            </div>
          ))}
        </div>

        {/* Problem - Simplified */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-card/90 border border-border/50 rounded-3xl p-8">
            <h2 className="text-xl font-bold text-primary mb-4">Problema de Negocio</h2>
            <p className="text-lg text-foreground/80 mb-4">
              El <span className="text-primary font-bold">{`"viaje de retorno vacio"`}</span> genera perdidas economicas significativas en el sector del transporte de carga. Cuando un camion entrega mercancia en otra ciudad, muchas veces regresa vacio porque no hay un sistema eficiente para conectarlo con cargas disponibles en esa zona.
            </p>
            <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 mb-4">
              <p className="text-foreground font-medium">
                <span className="text-primary font-bold">FleteYa</span> es una plataforma que conecta empresas generadoras de carga con transportadores mediante un sistema de <span className="text-accent font-semibold">matching inteligente basado en ubicacion, tipo de vehiculo y disponibilidad</span>.
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              Ademas, debe integrarse con el <strong>RNDC</strong> (Registro Nacional de Despachos de Carga) del Ministerio de Transporte para cumplir con la normativa colombiana.
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 animate-bounce">
          <div className="w-7 h-12 border-2 border-primary/40 rounded-full mx-auto flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-primary/60 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
