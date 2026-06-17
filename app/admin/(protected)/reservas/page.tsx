export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

async function getBookings() {
  return prisma.booking.findMany({
    orderBy: { startAt: "desc" },
    take: 50,
    include: {
      service: { select: { name: true, price: true } },
      barber: { select: { name: true } },
    },
  });
}

const statusLabels: Record<string, string> = {
  PENDING: "Pendiente",
  CONFIRMED: "Confirmada",
  CANCELLED: "Cancelada",
  COMPLETED: "Completada",
  NO_SHOW: "No se presentó",
};

const statusColors: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  PENDING: "secondary",
  CONFIRMED: "default",
  CANCELLED: "destructive",
  COMPLETED: "outline",
  NO_SHOW: "destructive",
};

export default async function AdminReservasPage() {
  const bookings = await getBookings();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Reservas</h1>
        <p className="text-zinc-400">Últimas {bookings.length} reservas</p>
      </div>

      <Card className="border-zinc-800 bg-zinc-900">
        <CardHeader>
          <CardTitle className="text-white">Todas las reservas</CardTitle>
        </CardHeader>
        <CardContent>
          {bookings.length === 0 ? (
            <p className="py-8 text-center text-zinc-400">No hay reservas aún.</p>
          ) : (
            <div className="space-y-3">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="grid gap-2 rounded-lg border border-zinc-800 bg-zinc-950 p-4 sm:grid-cols-4 sm:items-center"
                >
                  <div>
                    <div className="font-medium text-white">{booking.clientName}</div>
                    <div className="text-sm text-zinc-400">{booking.clientEmail}</div>
                    <div className="text-sm text-zinc-400">{booking.clientPhone}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">{booking.service.name}</div>
                    <div className="text-sm text-zinc-400">{booking.barber.name}</div>
                  </div>
                  <div>
                    <div className="text-sm text-white">
                      {new Intl.DateTimeFormat("es-CO", {
                        dateStyle: "medium",
                        timeStyle: "short",
                        timeZone: "America/Bogota",
                      }).format(booking.startAt)}
                    </div>
                    <div className="text-xs text-zinc-500">
                      ID: {booking.id.slice(0, 8).toUpperCase()}
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <Badge variant={statusColors[booking.status] ?? "outline"}>
                      {statusLabels[booking.status] ?? booking.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
