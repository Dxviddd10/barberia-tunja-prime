import { BookingFlow } from "@/components/booking/BookingFlow";
import { prisma } from "@/lib/prisma";

export default async function ReservarPage() {
  const [services, barbers] = await Promise.all([
    prisma.service.findMany({ where: { active: true }, orderBy: { name: "asc" } }),
    prisma.barber.findMany({ where: { active: true }, orderBy: { name: "asc" } }),
  ]);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <BookingFlow services={services} barbers={barbers} />
    </main>
  );
}