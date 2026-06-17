"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  CheckCircle2,
  Clock,
  Scissors,
} from "lucide-react";
import { format, addDays } from "date-fns";
import { es } from "date-fns/locale";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Service {
  id: string;
  name: string;
  duration: number;
  price: number;
  description: string | null;
}

interface Barber {
  id: string;
  name: string;
  bio: string | null;
}

// ─── Validation ───────────────────────────────────────────────────────────────

const contactSchema = z.object({
  clientName: z.string().min(2, "Nombre demasiado corto"),
  clientEmail: z.string().email("Email inválido"),
  clientPhone: z.string().min(7, "Teléfono inválido"),
  notes: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

// ─── Helper ───────────────────────────────────────────────────────────────────

function formatCOP(cents: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(cents / 100);
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function BookingClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [step, setStep] = useState(1);
  const [services, setServices] = useState<Service[]>([]);
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<string>("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  // ── Load services & barbers ───────────────────────────────────────────────
  useEffect(() => {
    Promise.all([
      fetch("/api/services").then((r) => r.json()),
      fetch("/api/barbers").then((r) => r.json()),
    ]).then(([s, b]) => {
      setServices(s);
      setBarbers(b);

      const serviceId = searchParams.get("service");
      const barberId = searchParams.get("barber");
      if (serviceId) {
        const found = (s as Service[]).find((x) => x.id === serviceId);
        if (found) setSelectedService(found);
      }
      if (barberId) {
        const found = (b as Barber[]).find((x) => x.id === barberId);
        if (found) setSelectedBarber(found);
      }
    });
  }, [searchParams]);

  // ── Load slots ────────────────────────────────────────────────────────────
  const loadSlots = useCallback(async () => {
    if (!selectedService || !selectedBarber || !selectedDate) return;
    setLoading(true);
    try {
      const res = await fetch(
        `/api/availability?barberId=${selectedBarber.id}&serviceId=${selectedService.id}&date=${selectedDate}`
      );
      const data = await res.json();
      setAvailableSlots(data.slots ?? []);
    } finally {
      setLoading(false);
    }
  }, [selectedService, selectedBarber, selectedDate]);

  useEffect(() => {
    loadSlots();
  }, [loadSlots]);

  // ── Submit ────────────────────────────────────────────────────────────────
  const onSubmit = async (data: ContactFormData) => {
    if (!selectedService || !selectedBarber || !selectedDate || !selectedSlot) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: selectedService.id,
          barberId: selectedBarber.id,
          date: selectedDate,
          slot: selectedSlot,
          ...data,
        }),
      });
      if (res.ok) {
        setSuccess(true);
      } else {
        const err = await res.json();
        alert(err.error ?? "Error al crear la reserva");
      }
    } finally {
      setSubmitting(false);
    }
  };

  // ── Dates (next 14 days, skipping Sundays) ────────────────────────────────
  const availableDates = Array.from({ length: 14 }, (_, i) => {
    const d = addDays(new Date(), i + 1);
    return format(d, "yyyy-MM-dd");
  });

  // ── Success ───────────────────────────────────────────────────────────────
  if (success) {
    return (
      <div className="flex flex-col items-center gap-6 py-12 text-center">
        <CheckCircle2 className="h-16 w-16 text-green-500" />
        <h1 className="text-3xl font-bold">¡Reserva confirmada!</h1>
        <p className="text-zinc-400">
          Revisa tu email, te enviamos los detalles de tu cita.
        </p>
        <Button
          className="bg-amber-500 text-zinc-950 hover:bg-amber-400 font-semibold"
          onClick={() => router.push("/")}
        >
          Volver al inicio
        </Button>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => router.push("/")}
          className="mb-4 flex items-center gap-1 text-sm text-zinc-400 hover:text-white transition-colors"
        >
          <ChevronLeft className="h-4 w-4" /> Inicio
        </button>
        <h1 className="text-3xl font-bold">Reservar cita</h1>
        <p className="mt-1 text-zinc-400">Paso {step} de 3</p>
        <div className="mt-4 flex gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1 flex-1 rounded-full transition-colors ${
                s <= step ? "bg-amber-500" : "bg-zinc-800"
              }`}
            />
          ))}
        </div>
      </div>

      {/* ── Step 1 ── */}
      {step === 1 && (
        <div className="space-y-8">
          <div>
            <h2 className="mb-4 text-xl font-semibold">Elige un servicio</h2>
            <div className="grid gap-3">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setSelectedService(service)}
                  className={`w-full rounded-xl border p-4 text-left transition-colors ${
                    selectedService?.id === service.id
                      ? "border-amber-500 bg-amber-500/10"
                      : "border-zinc-800 bg-zinc-900 hover:border-zinc-600"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-semibold text-white">{service.name}</div>
                      {service.description && (
                        <div className="mt-0.5 text-sm text-zinc-400">
                          {service.description}
                        </div>
                      )}
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-bold text-amber-400">
                        {formatCOP(service.price)}
                      </div>
                      <div className="flex items-center justify-end gap-1 text-xs text-zinc-500">
                        <Clock className="h-3 w-3" /> {service.duration} min
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-xl font-semibold">Elige un barbero</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {barbers.map((barber) => (
                <button
                  key={barber.id}
                  onClick={() => setSelectedBarber(barber)}
                  className={`rounded-xl border p-4 text-left transition-colors ${
                    selectedBarber?.id === barber.id
                      ? "border-amber-500 bg-amber-500/10"
                      : "border-zinc-800 bg-zinc-900 hover:border-zinc-600"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-500/10 font-bold text-amber-400">
                      {barber.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-white">{barber.name}</div>
                      {barber.bio && (
                        <div className="line-clamp-2 text-xs text-zinc-400">
                          {barber.bio}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <Button
            onClick={() => setStep(2)}
            disabled={!selectedService || !selectedBarber}
            className="w-full bg-amber-500 text-zinc-950 hover:bg-amber-400 font-semibold"
            size="lg"
          >
            Continuar <ChevronRight className="ml-1 h-5 w-5" />
          </Button>
        </div>
      )}

      {/* ── Step 2 ── */}
      {step === 2 && (
        <div className="space-y-8">
          <div>
            <h2 className="mb-4 text-xl font-semibold">Selecciona la fecha</h2>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-7">
              {availableDates.map((date) => {
                const d = new Date(date + "T12:00:00");
                return (
                  <button
                    key={date}
                    onClick={() => {
                      setSelectedDate(date);
                      setSelectedSlot("");
                    }}
                    className={`rounded-xl border p-3 text-center transition-colors ${
                      selectedDate === date
                        ? "border-amber-500 bg-amber-500/10"
                        : "border-zinc-800 bg-zinc-900 hover:border-zinc-600"
                    }`}
                  >
                    <div className="text-xs capitalize text-zinc-400">
                      {format(d, "EEE", { locale: es })}
                    </div>
                    <div className="mt-0.5 font-bold text-white">{format(d, "d")}</div>
                    <div className="text-xs capitalize text-zinc-500">
                      {format(d, "MMM", { locale: es })}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {selectedDate && (
            <div>
              <h2 className="mb-4 text-xl font-semibold">Selecciona la hora</h2>
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-amber-400" />
                </div>
              ) : availableSlots.length === 0 ? (
                <p className="py-8 text-center text-zinc-400">
                  No hay horarios disponibles. Prueba con otro día.
                </p>
              ) : (
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`rounded-lg border py-3 text-sm font-medium transition-colors ${
                        selectedSlot === slot
                          ? "border-amber-500 bg-amber-500/10 text-amber-400"
                          : "border-zinc-800 bg-zinc-900 text-white hover:border-zinc-600"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="flex gap-3">
            <Button
              onClick={() => setStep(1)}
              variant="outline"
              className="flex-1 border-zinc-700 text-white hover:bg-zinc-800"
              size="lg"
            >
              <ChevronLeft className="mr-1 h-5 w-5" /> Atrás
            </Button>
            <Button
              onClick={() => setStep(3)}
              disabled={!selectedDate || !selectedSlot}
              className="flex-1 bg-amber-500 text-zinc-950 hover:bg-amber-400 font-semibold"
              size="lg"
            >
              Continuar <ChevronRight className="ml-1 h-5 w-5" />
            </Button>
          </div>
        </div>
      )}

      {/* ── Step 3 ── */}
      {step === 3 && (
        <div className="space-y-8">
          <Card className="border-zinc-800 bg-zinc-900">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base text-white">
                <Scissors className="h-4 w-4 text-amber-400" />
                Resumen de tu cita
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-400">Servicio</span>
                <span className="font-medium text-white">{selectedService?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Barbero</span>
                <span className="font-medium text-white">{selectedBarber?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Fecha</span>
                <span className="capitalize font-medium text-white">
                  {selectedDate
                    ? format(new Date(selectedDate + "T12:00:00"), "EEEE d 'de' MMMM", {
                        locale: es,
                      })
                    : ""}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Hora</span>
                <Badge className="border-amber-500/20 bg-amber-500/10 text-amber-400">
                  {selectedSlot}
                </Badge>
              </div>
              <div className="flex justify-between border-t border-zinc-800 pt-2">
                <span className="text-zinc-400">Total</span>
                <span className="font-bold text-amber-400">
                  {selectedService ? formatCOP(selectedService.price) : ""}
                </span>
              </div>
            </CardContent>
          </Card>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <h2 className="text-xl font-semibold">Tus datos de contacto</h2>

            <div className="space-y-1">
              <Label htmlFor="clientName">Nombre completo</Label>
              <Input
                id="clientName"
                placeholder="Juan Pérez"
                className="border-zinc-700 bg-zinc-900 text-white placeholder:text-zinc-600"
                {...register("clientName")}
              />
              {errors.clientName && (
                <p className="text-xs text-red-400">{errors.clientName.message}</p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="clientEmail">Email</Label>
              <Input
                id="clientEmail"
                type="email"
                placeholder="juan@ejemplo.com"
                className="border-zinc-700 bg-zinc-900 text-white placeholder:text-zinc-600"
                {...register("clientEmail")}
              />
              {errors.clientEmail && (
                <p className="text-xs text-red-400">{errors.clientEmail.message}</p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="clientPhone">Teléfono / WhatsApp</Label>
              <Input
                id="clientPhone"
                type="tel"
                placeholder="+57 300 000 0000"
                className="border-zinc-700 bg-zinc-900 text-white placeholder:text-zinc-600"
                {...register("clientPhone")}
              />
              {errors.clientPhone && (
                <p className="text-xs text-red-400">{errors.clientPhone.message}</p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="notes">Notas adicionales (opcional)</Label>
              <Input
                id="notes"
                placeholder="Ej: quiero fade bajo"
                className="border-zinc-700 bg-zinc-900 text-white placeholder:text-zinc-600"
                {...register("notes")}
              />
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                onClick={() => setStep(2)}
                variant="outline"
                className="flex-1 border-zinc-700 text-white hover:bg-zinc-800"
                size="lg"
              >
                <ChevronLeft className="mr-1 h-5 w-5" /> Atrás
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                className="flex-1 bg-amber-500 text-zinc-950 hover:bg-amber-400 font-semibold"
                size="lg"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Reservando...
                  </>
                ) : (
                  "Confirmar reserva"
                )}
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
