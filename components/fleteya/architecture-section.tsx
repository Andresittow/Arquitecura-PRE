"use client";

import { motion } from "framer-motion";
import { Box, ArrowRightLeft, Zap, Shield, RefreshCcw } from "lucide-react";

export function ArchitectureSection() {
  return (
    <section id="arquitectura" className="min-h-screen py-20 px-6 flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            Decisión Principal
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 text-foreground">
            Arquitectura Elegida
          </h2>
        </motion.div>

        {/* Hero Panel de Arquitectura */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-accent/10 p-8 md:p-12 mb-10"
        >
          {/* Icono decorativo */}
          <div className="absolute top-6 right-6 opacity-10">
            <Box className="w-32 h-32 text-primary" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 rounded-xl bg-primary/20 border border-primary/30">
                <Box className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-primary">
                Microservicios Basados en Eventos
              </h3>
            </div>

            <p className="text-lg text-foreground/90 leading-relaxed mb-8 max-w-4xl">
              El sistema FleteYa se descompone en <strong className="text-primary">servicios independientes</strong> que 
              se comunican mediante eventos asincrónicos. Esta arquitectura permite que cada servicio evolucione, 
              escale y se despliegue de forma autónoma, sin afectar al resto del sistema.
            </p>

            {/* Diagrama visual de servicios */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {[
                { name: "Matching", desc: "Conecta cargas con conductores" },
                { name: "Usuarios", desc: "Gestión de perfiles y auth" },
                { name: "RNDC", desc: "Integración con Mintransporte" },
                { name: "Notificaciones", desc: "Alertas en tiempo real" },
              ].map((service, i) => (
                <motion.div
                  key={service.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  viewport={{ once: true }}
                  className="p-4 rounded-xl bg-card/80 border border-border hover:border-primary/50 transition-colors"
                >
                  <div className="text-primary font-semibold mb-1">{service.name}</div>
                  <div className="text-sm text-muted-foreground">{service.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Comunicación Asíncrona - Sección destacada */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-accent/30 bg-gradient-to-r from-accent/10 via-card to-accent/5 p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <ArrowRightLeft className="w-6 h-6 text-accent" />
            <h4 className="text-xl font-bold text-accent">Comunicación Asíncrona con Eventos</h4>
          </div>

          <p className="text-foreground/90 leading-relaxed mb-6">
            Los servicios no se llaman directamente entre sí. En su lugar, publican y consumen eventos 
            a través de un broker de mensajes. Esto significa que si un servicio está ocupado o caído, 
            los demás pueden seguir operando normalmente.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-accent/20 mt-1">
                <Zap className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="font-semibold text-foreground mb-1">Sin Dependencias Directas</div>
                <p className="text-sm text-muted-foreground">
                  Los servicios no necesitan conocerse entre sí, solo los eventos que emiten y consumen.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-accent/20 mt-1">
                <Shield className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="font-semibold text-foreground mb-1">Tolerancia a Fallos</div>
                <p className="text-sm text-muted-foreground">
                  Si el RNDC tarda en responder, el sistema no se bloquea. Los eventos se encolan y procesan después.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-accent/20 mt-1">
                <RefreshCcw className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="font-semibold text-foreground mb-1">Escalabilidad Independiente</div>
                <p className="text-sm text-muted-foreground">
                  Cada servicio escala según su demanda. Matching puede tener más instancias sin afectar Usuarios.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Por qué esta arquitectura */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-10 p-6 rounded-xl bg-card/50 border border-border"
        >
          <h4 className="font-semibold text-foreground mb-4">¿Por qué elegimos esta arquitectura?</h4>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>El RNDC es un sistema externo con tiempos de respuesta impredecibles. La comunicación asíncrona nos permite no depender de su disponibilidad.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>El negocio de transporte tiene picos de demanda. Con microservicios podemos escalar solo los componentes que lo necesitan.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Diferentes equipos pueden trabajar en diferentes servicios sin bloquearse mutuamente.</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
