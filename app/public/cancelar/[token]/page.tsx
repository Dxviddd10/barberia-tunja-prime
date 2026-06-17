"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, XCircle, CheckCircle2, Scissors } from "lucide-react";

interface PageProps {
  params: Promise<{ token: string }>;
}

export default function CancelarCitaPage({ params }: PageProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function handleCancel() {
    setLoading(true);
    setError("");

    try {
      const { token } = await params;
      const res = await fetch(`/api/bookings/cancel/${token}`, {
        method: "POST",
      });

      if (res.ok) {
        setDone(true);
      } else {
        const data = await res.json();
        setError(data.error ?? "No se pudo cancelar la cita. Es posible que el enlace haya expirado.");
      }
    } catch {
      setError("Error de red. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4">
        <Card className="w-full max-w-md border-zinc-800 bg-zinc-900 text-center">
          <CardContent className="flex flex-col items-center gap-4 py-10">
            <CheckCircle2 className="h-16 w-16 text-green-500" />
            <h1 className="text-2xl font-bold text-white">Cita cancelada</h1>
            <p className="text-zinc-400">
              Tu cita ha sido cancelada exitosamente. Si deseas reagendar, puedes hacerlo desde la página principal.
            </p>
            <Button
              onClick={() => router.push("/")}
              className="mt-2 bg-amber-500 text-zinc-950 hover:bg-amber-400 font-semibold"
            >
              Volver al inicio
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4">
      <Card className="w-full max-w-md border-zinc-800 bg-zinc-900">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10">
            <XCircle className="h-6 w-6 text-red-400" />
          </div>
          <CardTitle className="text-white">Cancelar cita</CardTitle>
          <CardDescription className="text-zinc-400">
            ¿Estás seguro de que quieres cancelar tu reserva? Esta acción no se puede deshacer.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <p className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <div className="flex flex-col gap-3">
            <Button
              onClick={handleCancel}
              disabled={loading}
              className="w-full bg-red-600 text-white hover:bg-red-700 font-semibold"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Cancelando...
                </>
              ) : (
                "Sí, cancelar cita"
              )}
            </Button>

            <Button
              onClick={() => router.push("/")}
              variant="outline"
              className="w-full border-zinc-700 text-white hover:bg-zinc-800"
            >
              No, mantener mi cita
            </Button>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-zinc-600">
            <Scissors className="h-3 w-3" />
            Barbería Tunja Prime
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
