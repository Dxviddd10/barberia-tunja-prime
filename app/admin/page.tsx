import { CalendarClock, Scissors, UserRoundCheck, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const today = new Date();
  const startOfDay = new Date(today);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(today);
  endOfDay.setHours(23, 59, 59, 999);

  const [totalBookings, todayBookings, upcomingBookings, services, barbers] =
    await Promise.all([
      prisma.booking.count(),
      prisma.booking.count({ where: { startsAt: { gte: startOfDay, lte: endOfDay } } }),
      prisma.booking.findMany({
        where: { startsAt: { gte: today }, status: { in: ["PENDING", "CONFIRMED"] } },
        include: { user: true, barber: true, service: true },
        orderBy: { startsAt: "asc" },
        take: 8,
      }),
      prisma.service.count({ where: { active: true } }),
      prisma.barber.count({ where: { active: true } }),
    ]);

  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-8 text-zinc-50">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-amber-300">Admin</p>
            <h1 className="text-3xl font-semibold">Dashboard</h1>
          </div>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-4">
          <StatCard icon={<CalendarClock />} label="Total citas" value={totalBookings} />
          <StatCard icon={<UserRoundCheck />} label="Citas de hoy" value={todayBookings} />
          <StatCard icon={<Scissors />} label="Servicios activos" value={services} />
          <StatCard icon={<Users />} label="Barberos activos" value={barbers} />
        </div>

        <section className="mt-8 rounded-lg border border-zinc-800 bg-zinc-900">
          <div className="border-b border-zinc-800 p-4">
            <h2 className="font-semibold">Proximas citas</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-zinc-400">
                <tr>
                  <th className="p-4">Cliente</th>
                  <th className="p-4">Servicio</th>
                  <th className="p-4">Barbero</th>
                  <th className="p-4">Fecha</th>
                  <th className="p-4">Estado</th>
                </tr>
              </thead>
              <tbody>
                {upcomingBookings.map((booking) => (
                  <tr key={booking.id} className="border-t border-zinc-800">
                    <td className="p-4">{booking.user.name}</td>
                    <td className="p-4">{booking.service.name}</td>
                    <td className="p-4">{booking.barber.name}</td>
                    <td className="p-4">
                      {booking.startsAt.toLocaleString("es-CO", {
                        dateStyle: "medium",
                        timeStyle: "short",
                        timeZone: "America/Bogota",
                      })}
                    </td>
                    <td className="p-4">{booking.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <article className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-amber-400 text-zinc-950">
        {icon}
      </div>
      <p className="text-sm text-zinc-400">{label}</p>
      <p className="mt-1 text-3xl font-semibold">{value}</p>
    </article>
  );
}
