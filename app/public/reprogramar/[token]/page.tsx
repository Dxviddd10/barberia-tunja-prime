"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RescheduleBookingPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = use(params);
  const router = useRouter();

  const handleCancelAndReschedule = async () => {
    // Primero cancela
    await fetch("/api/bookings/cancel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });
    // Luego redirige a reservar de nuevo
    router.push("/public/reservar");
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-4 text-zinc-50">
      <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-8 shadow-xl text-center">
        <div className="mb-4 mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-400 text-zinc-950">
          <Scissors className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-semibold mb-2">Reprogramar Cita</h1>
        <p className="text-zinc-400 mb-8">
          Para reprogramar tu cita, primero debemos cancelar la actual y luego podrás elegir un nuevo horario.
        </p>
        <div className="flex flex-col gap-3">
          <Button onClick={handleCancelAndReschedule} className="w-full bg-amber-400 text-zinc-950 hover:bg-amber-500">
            Cancelar y Reprogramar
          </Button>
          <Button onClick={() => router.push("/public")} variant="outline" className="w-full border-zinc-700 text-zinc-300 hover:text-white">
            Volver al inicio
          </Button>
        </div>
      </div>
    </main>
  );
}
