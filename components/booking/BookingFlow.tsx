"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatCop } from "@/lib/utils";

type Service = {
  id: string;
  name: string;
  description: string;
  durationMin: number;
  priceCents: number;
};

type Barber = {
  id: string;
  name: string;
  description: string;
  photo?: string | null;
};

export function BookingFlow({
  services,
  barbers,
}: {
  services: Service[];
  barbers: Barber[];
}) {
  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState("");
  const [barberId, setBarberId] = useState("");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [success, setSuccess] = useState(false);

  const selectedService = services.find((service) => service.id === serviceId);
  const selectedBarber = barbers.find((barber) => barber.id === barberId);

  if (success) {
    return (
      <section className="mx-auto max-w-xl px-4 py-16">
        <div className="rounded-lg border border-amber-300/40 bg-zinc-900 p-6">
          <h1 className="text-3xl font-semibold">Reserva confirmada</h1>
          <p className="mt-3 text-zinc-300">
            Te enviamos los detalles al correo. Nos vemos en la barberia.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto grid max-w-5xl gap-6 px-4 py-8 md:grid-cols-[1fr_320px]">
      <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-4">
        <div className="mb-5 flex items-center justify-between text-sm text-zinc-400">
          <span>Paso {step} de 3</span>
          <span>Reserva en menos de 2 minutos</span>
        </div>

        {step === 1 && (
          <div className="space-y-5">
            <h1 className="text-2xl font-semibold">Elige servicio y barbero</h1>
            <div className="grid gap-3 sm:grid-cols-2">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setServiceId(service.id)}
                  className={`rounded-lg border p-4 text-left transition ${
                    serviceId === service.id
                      ? "border-amber-400 bg-amber-400/10"
                      : "border-zinc-800 bg-zinc-900"
                  }`}
                >
                  <strong>{service.name}</strong>
                  <p className="mt-1 text-sm text-zinc-400">{service.description}</p>
                  <p className="mt-3 text-sm text-amber-300">
                    {service.durationMin} min · {formatCop(service.priceCents)}
                  </p>
                </button>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {barbers.map((barber) => (
                <button
                  key={barber.id}
                  onClick={() => setBarberId(barber.id)}
                  className={`rounded-lg border p-4 text-left transition ${
                    barberId === barber.id
                      ? "border-amber-400 bg-amber-400/10"
                      : "border-zinc-800 bg-zinc-900"
                  }`}
                >
                  <strong>{barber.name}</strong>
                  <p className="mt-1 text-sm text-zinc-400">{barber.description}</p>
                </button>
              ))}
            </div>

            <Button disabled={!serviceId || !barberId} onClick={() => setStep(2)}>
              Continuar
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h1 className="text-2xl font-semibold">Selecciona fecha y hora</h1>
            <input
              type="date"
              value={date}
              min={new Date().toISOString().slice(0, 10)}
              onChange={(event) => {
                setDate(event.target.value);
                setSlot("");
              }}
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 p-3"
            />
            <AvailableSlots
              serviceId={serviceId}
              barberId={barberId}
              date={date}
              selectedSlot={slot}
              onSelect={setSlot}
            />
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)}>
                Atras
              </Button>
              <Button disabled={!slot} onClick={() => setStep(3)}>
                Continuar
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <form
            className="space-y-4"
            onSubmit={async (event) => {
              event.preventDefault();
              const formData = new FormData(event.currentTarget);
              const response = await fetch("/api/bookings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  customer: {
                    name: formData.get("name"),
                    email: formData.get("email"),
                    phone: formData.get("phone"),
                  },
                  serviceId,
                  barberId,
                  startsAt: slot,
                  notes: formData.get("notes"),
                }),
              });

              if (response.ok) setSuccess(true);
            }}
          >
            <h1 className="text-2xl font-semibold">Confirma tu cita</h1>
            <input name="name" required placeholder="Nombre" className="w-full rounded-md border border-zinc-700 bg-zinc-900 p-3" />
            <input name="email" required type="email" placeholder="Correo" className="w-full rounded-md border border-zinc-700 bg-zinc-900 p-3" />
            <input name="phone" required placeholder="Telefono" className="w-full rounded-md border border-zinc-700 bg-zinc-900 p-3" />
            <textarea name="notes" placeholder="Notas opcionales" className="w-full rounded-md border border-zinc-700 bg-zinc-900 p-3" />
            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(2)}>
                Atras
              </Button>
              <Button type="submit">Confirmar reserva</Button>
            </div>
          </form>
        )}
      </div>

      <aside className="rounded-lg border border-zinc-800 bg-zinc-950 p-4">
        <h2 className="font-semibold">Resumen</h2>
        <div className="mt-4 space-y-2 text-sm text-zinc-400">
          <p>{selectedService?.name ?? "Selecciona un servicio"}</p>
          <p>{selectedBarber?.name ?? "Selecciona un barbero"}</p>
          <p>{slot ? new Date(slot).toLocaleString("es-CO") : "Selecciona horario"}</p>
        </div>
        {selectedService && (
          <p className="mt-4 text-amber-300">
            {selectedService.durationMin} min · {formatCop(selectedService.priceCents)}
          </p>
        )}
      </aside>
    </section>
  );
}

function AvailableSlots(props: {
  serviceId: string;
  barberId: string;
  date: string;
  selectedSlot: string;
  onSelect: (slot: string) => void;
}) {
  const [slots, setSlots] = useState<Array<{ startsAt: string; label: string }>>([]);
  const [loading, setLoading] = useState(false);

  async function loadSlots() {
    if (!props.serviceId || !props.barberId || !props.date) return;
    setLoading(true);
    const response = await fetch(
      `/api/availability?serviceId=${props.serviceId}&barberId=${props.barberId}&date=${props.date}`
    );
    const data = await response.json();
    setSlots(data.slots ?? []);
    setLoading(false);
  }

  return (
    <div className="space-y-3">
      <Button type="button" variant="outline" onClick={loadSlots} disabled={!props.date || loading}>
        {loading ? "Consultando..." : "Ver horarios disponibles"}
      </Button>
      <div className="grid grid-cols-3 gap-2">
        {slots.map((slot) => (
          <button
            key={slot.startsAt}
            type="button"
            onClick={() => props.onSelect(slot.startsAt)}
            className={`rounded-md border px-3 py-2 text-sm ${
              props.selectedSlot === slot.startsAt
                ? "border-amber-400 bg-amber-400 text-zinc-950"
                : "border-zinc-800 bg-zinc-900"
            }`}
          >
            {slot.label}
          </button>
        ))}
      </div>
    </div>
  );
}
