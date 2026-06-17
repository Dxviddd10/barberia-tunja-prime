export const dynamic = "force-dynamic";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { prisma } from "@/lib/prisma";
import { formatCOP } from "@/lib/utils";
import { Scissors, Clock, MapPin, Phone, Star, ChevronRight } from "lucide-react";

async function getServices() {
  return prisma.service.findMany({
    where: { active: true },
    orderBy: { price: "asc" },
  });
}

async function getBarbers() {
  return prisma.barber.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
  });
}

export default async function HomePage() {
  const [services, barbers] = await Promise.all([getServices(), getBarbers()]);

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Hero */}
      <section className="relative flex min-h-[90vh] flex-col items-center justify-center px-4 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 to-zinc-950" />
        <div className="relative z-10 max-w-2xl">
          <Badge className="mb-6 bg-amber-500/10 text-amber-400 border-amber-500/20">
            Tunja · Boyacá · Colombia
          </Badge>
          <h1 className="mb-4 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            Barbería{" "}
            <span className="text-amber-400">Tunja Prime</span>
          </h1>
          <p className="mb-8 text-lg text-zinc-400 sm:text-xl">
            Cortes premium, acabados perfectos. Reserva tu cita en segundos y llega listo.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              className="bg-amber-500 text-zinc-950 hover:bg-amber-400 font-semibold text-base"
            >
              <Link href="/reservar">
                Reservar ahora <ChevronRight className="ml-1 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-zinc-700 text-white hover:bg-zinc-800"
            >
              <a href="#servicios">Ver servicios</a>
            </Button>
          </div>
        </div>
        {/* Decorative bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-zinc-950 to-transparent" />
      </section>

      {/* Social proof */}
      <section className="py-8 border-y border-zinc-800">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-8 px-4 text-sm text-zinc-400">
          <span className="flex items-center gap-2">
            <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
            <strong className="text-white">4.9</strong> de 200+ reseñas
          </span>
          <span className="hidden h-4 w-px bg-zinc-700 sm:block" />
          <span className="flex items-center gap-2">
            <Scissors className="h-4 w-4 text-amber-400" />
            <strong className="text-white">+5.000</strong> cortes realizados
          </span>
          <span className="hidden h-4 w-px bg-zinc-700 sm:block" />
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-amber-400" />
            Lunes a sábado <strong className="text-white">9am – 7pm</strong>
          </span>
        </div>
      </section>

      {/* Services */}
      <section id="servicios" className="mx-auto max-w-5xl px-4 py-20">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold sm:text-4xl">Nuestros servicios</h2>
          <p className="text-zinc-400">Elige el servicio que necesitas y reserva al instante</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.id}
              className="group border-zinc-800 bg-zinc-900 hover:border-amber-500/50 transition-colors"
            >
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-amber-500/10">
                  <Scissors className="h-6 w-6 text-amber-400" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">{service.name}</h3>
                {service.description && (
                  <p className="mb-4 text-sm text-zinc-400">{service.description}</p>
                )}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-amber-400">
                      {formatCOP(service.price)}
                    </span>
                  </div>
                  <Badge variant="secondary" className="bg-zinc-800 text-zinc-300">
                    <Clock className="mr-1 h-3 w-3" />
                    {service.duration} min
                  </Badge>
                </div>
                <Button
                  asChild
                  className="mt-4 w-full bg-amber-500 text-zinc-950 hover:bg-amber-400 font-semibold"
                >
                  <Link href={`/reservar?service=${service.id}`}>Reservar</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Barbers */}
      {barbers.length > 0 && (
        <section id="barberos" className="bg-zinc-900 py-20">
          <div className="mx-auto max-w-5xl px-4">
            <div className="mb-12 text-center">
              <h2 className="mb-3 text-3xl font-bold sm:text-4xl">Nuestro equipo</h2>
              <p className="text-zinc-400">Profesionales con años de experiencia</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {barbers.map((barber) => (
                <Card
                  key={barber.id}
                  className="border-zinc-800 bg-zinc-950 text-center"
                >
                  <CardContent className="p-8">
                    <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-amber-500/10 text-3xl font-bold text-amber-400">
                      {barber.name.charAt(0)}
                    </div>
                    <h3 className="mb-1 text-lg font-semibold text-white">{barber.name}</h3>
                    {barber.bio && (
                      <p className="text-sm text-zinc-400">{barber.bio}</p>
                    )}
                    <Button
                      asChild
                      variant="outline"
                      className="mt-4 w-full border-zinc-700 text-white hover:bg-zinc-800"
                    >
                      <Link href={`/reservar?barber=${barber.id}`}>Reservar con {barber.name.split(" ")[0]}</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
          ¿Listo para tu próximo corte?
        </h2>
        <p className="mb-8 text-zinc-400">
          Reserva en 3 pasos, recibe confirmación inmediata por email.
        </p>
        <Button
          asChild
          size="lg"
          className="bg-amber-500 text-zinc-950 hover:bg-amber-400 font-semibold text-base px-8"
        >
          <Link href="/reservar">
            Reservar mi cita <ChevronRight className="ml-1 h-5 w-5" />
          </Link>
        </Button>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-10">
        <div className="mx-auto max-w-5xl px-4">
          <div className="flex flex-col items-center gap-4 text-center text-sm text-zinc-500">
            <div className="flex items-center gap-2 font-bold text-white text-base">
              <Scissors className="h-5 w-5 text-amber-400" />
              Barbería Tunja Prime
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4 text-amber-400" />
                Tunja, Boyacá, Colombia
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4 text-amber-400" />
                Lun–Sáb 9:00–19:00
              </span>
              <span className="flex items-center gap-1">
                <Phone className="h-4 w-4 text-amber-400" />
                +57 300 000 0000
              </span>
            </div>
            <p className="text-zinc-600">© {new Date().getFullYear()} Barbería Tunja Prime. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
