import Link from "next/link";
import { CalendarDays, MapPin, Scissors, Star } from "lucide-react";
import { FloatingWhatsApp } from "@/components/landing/FloatingWhatsApp";

const services = [
  ["Corte clasico", "Precision sobria para todos los dias", "30 min", "$35.000"],
  ["Fade", "Degradado limpio con acabado premium", "45 min", "$45.000"],
  ["Corte + barba", "Servicio completo para salir listo", "60 min", "$65.000"],
  ["Perfilado de barba", "Lineas definidas y ritual de cuidado", "25 min", "$28.000"],
];

const barbers = [
  ["Alejandro Rojas", "Fades, barba y cortes ejecutivos"],
  ["Santiago Mora", "Texturas, crop y estilo urbano"],
  ["Mateo Casas", "Clasicos, tijera y asesoria premium"],
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <section className="relative min-h-[92svh] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1800&q=85')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-zinc-950" />
        <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <div className="flex items-center gap-2 font-semibold">
            <Scissors className="h-5 w-5 text-amber-300" />
            Tunja Prime
          </div>
          <Link href="/reservar" className="text-sm font-semibold text-amber-300">
            Reservar
          </Link>
        </nav>
        <div className="relative mx-auto flex min-h-[78svh] max-w-6xl flex-col justify-end px-4 pb-14">
          <p className="mb-3 text-sm uppercase tracking-[0.22em] text-amber-300">
            Barberia premium en Tunja
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-tight md:text-7xl">
            Barberia Tunja Prime
          </h1>
          <p className="mt-4 max-w-xl text-lg text-zinc-200">
            Cortes precisos, barbas impecables y una reserva online sin vueltas.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/reservar"
              className="inline-flex items-center gap-2 rounded-md bg-amber-400 px-5 py-3 font-semibold text-zinc-950 transition hover:bg-amber-300"
            >
              <CalendarDays className="h-5 w-5" />
              Reservar cita
            </Link>
            <a
              href="#ubicacion"
              className="inline-flex items-center gap-2 rounded-md border border-zinc-600 px-5 py-3 font-semibold text-zinc-50 transition hover:bg-zinc-900"
            >
              <MapPin className="h-5 w-5" />
              Ver ubicacion
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-semibold">Servicios</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-4">
          {services.map(([name, description, duration, price]) => (
            <article key={name} className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
              <h3 className="font-semibold">{name}</h3>
              <p className="mt-2 min-h-10 text-sm text-zinc-400">{description}</p>
              <p className="mt-4 text-sm text-amber-300">
                {duration} · {price}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-semibold">Barberos</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {barbers.map(([name, specialty]) => (
            <article key={name} className="rounded-lg border border-zinc-800 bg-zinc-900 p-5">
              <div className="mb-4 h-48 rounded-md bg-zinc-800 bg-[url('https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80')] bg-cover bg-center" />
              <h3 className="font-semibold">{name}</h3>
              <p className="mt-2 text-sm text-zinc-400">{specialty}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-semibold">Galeria</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="aspect-[4/5] rounded-lg bg-zinc-800 bg-[url('https://images.unsplash.com/photo-1622286346003-c8b6b0a613b3?auto=format&fit=crop&w=700&q=80')] bg-cover bg-center"
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-4 md:grid-cols-3">
          {["Excelente atencion y el fade quedo perfecto.", "Reservar fue rapido, sin chats eternos.", "Ambiente elegante y barberos muy tecnicos."].map(
            (quote) => (
              <blockquote key={quote} className="rounded-lg border border-zinc-800 bg-zinc-900 p-5">
                <Star className="h-5 w-5 fill-amber-300 text-amber-300" />
                <p className="mt-4 text-zinc-300">{quote}</p>
              </blockquote>
            )
          )}
        </div>
      </section>

      <section id="ubicacion" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-semibold">Ubicacion</h2>
        <div className="mt-6 rounded-lg border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-zinc-300">Tunja, Boyaca. Cerca al centro historico.</p>
          <div className="mt-4 aspect-video rounded-md bg-zinc-800" />
        </div>
      </section>

      <FloatingWhatsApp />
    </main>
  );
}