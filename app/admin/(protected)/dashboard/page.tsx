export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Scissors, TrendingUp } from "lucide-react";
import { formatCOP } from "@/lib/utils";

async function getStats() {
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);

  const [todayBookings, totalBookings, totalRevenue, activeBarbers] = await Promise.all([
    prisma.booking.count({
      where: {
        startAt: { gte: today, lt: tomorrow },
        status: { notIn: ["CANCELLED"] },
      },
    }),
    prisma.booking.count({ where: { status: { notIn: ["CANCELLED"] } } }),
    prisma.booking.findMany({
      where: { status: "COMPLETED" },
      include: { service: { select: { price: true } } },
    }),
    prisma.barber.count({ where: { active: true } }),
  ]);

  const revenue = totalRevenue.reduce((sum, b) => sum + b.service.price, 0);

  return { todayBookings, totalBookings, revenue, activeBarbers };
}

async function getRecentBookings() {
  return prisma.booking.findMany({
    take: 10,
    orderBy: { createdAt: "desc" },
    include: {
      service: { select: { name: true } },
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

export default async function AdminDashboardPage() {
  const [stats, recentBookings] = await Promise.all([getStats(), getRecentBookings()]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-zinc-400">Resumen de actividad</p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-zinc-800 bg-zinc-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Citas hoy</CardTitle>
            <Calendar className="h-4 w-4 text-amber-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{stats.todayBookings}</div>
          </CardContent>
        </Card>

        <Card className="border-zinc-800 bg-zinc-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Total reservas</CardTitle>
            <Scissors className="h-4 w-4 text-amber-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{stats.totalBookings}</div>
          </CardContent>
        </Card>

        <Card className="border-zinc-800 bg-zinc-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Ingresos</CardTitle>
            <TrendingUp className="h-4 w-4 text-amber-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{formatCOP(stats.revenue)}</div>
          </CardContent>
        </Card>

        <Card className="border-zinc-800 bg-zinc-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Barberos activos</CardTitle>
            <Users className="h-4 w-4 text-amber-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{stats.activeBarbers}</div>
          </CardContent>
        </Card>
      </div>

      {/* Recent bookings */}
      <Card className="border-zinc-800 bg-zinc-900">
        <CardHeader>
          <CardTitle className="text-white">Últimas reservas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentBookings.length === 0 ? (
              <p className="text-center text-zinc-400 py-8">No hay reservas aún.</p>
            ) : (
              recentBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3"
                >
                  <div>
                    <div className="font-medium text-white">{booking.clientName}</div>
                    <div className="text-sm text-zinc-400">
                      {booking.service.name} · {booking.barber.name}
                    </div>
                    <div className="text-xs text-zinc-500">
                      {new Intl.DateTimeFormat("es-CO", {
                        dateStyle: "short",
                        timeStyle: "short",
                        timeZone: "America/Bogota",
                      }).format(booking.startAt)}
                    </div>
                  </div>
                  <Badge variant={statusColors[booking.status] ?? "outline"}>
                    {statusLabels[booking.status] ?? booking.status}
                  </Badge>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
