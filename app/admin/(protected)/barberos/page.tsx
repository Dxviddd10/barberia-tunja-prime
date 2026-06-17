export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

async function getBarbers() {
  return prisma.barber.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: {
        select: { bookings: true },
      },
    },
  });
}

export default async function AdminBarberosPage() {
  const barbers = await getBarbers();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Barberos</h1>
        <p className="text-zinc-400">{barbers.length} barberos registrados</p>
      </div>

      <Card className="border-zinc-800 bg-zinc-900">
        <CardHeader>
          <CardTitle className="text-white">Equipo</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {barbers.map((barber) => (
              <div
                key={barber.id}
                className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-500/10 font-bold text-amber-400">
                    {barber.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-white">{barber.name}</span>
                      {!barber.active && (
                        <Badge variant="destructive" className="text-xs">
                          Inactivo
                        </Badge>
                      )}
                    </div>
                    {barber.bio && (
                      <p className="text-sm text-zinc-400">{barber.bio}</p>
                    )}
                  </div>
                </div>
                <div className="text-right text-sm">
                  <div className="font-medium text-white">{barber._count.bookings}</div>
                  <div className="text-zinc-500">reservas</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
