import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth"
import { DataTable } from "@/components/ui/data-table"
import { columns, type BookingColumn } from "./columns"

export const dynamic = "force-dynamic"

export default async function BookingsAdminPage() {
  await requireAdmin()

  const rawBookings = await prisma.booking.findMany({
    include: {
      user: true,
      barber: true,
      service: true,
    },
    orderBy: {
      startsAt: "desc"
    }
  })

  const bookings: BookingColumn[] = rawBookings.map(b => ({
    id: b.id,
    clientName: b.user.name,
    clientEmail: b.user.email,
    serviceName: b.service.name,
    barberName: b.barber.name,
    startsAt: b.startsAt,
    status: b.status,
  }))

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold">Gestión de Reservas</h1>
        <p className="mt-2 text-zinc-400">
          Visualiza y administra todas las citas agendadas en la plataforma.
        </p>
      </div>

      <DataTable columns={columns} data={bookings} />
    </div>
  )
}
