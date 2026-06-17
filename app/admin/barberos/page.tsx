import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth"
import { DataTable } from "@/components/ui/data-table"
import { columns, type BarberColumn } from "./columns"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function BarbersAdminPage() {
  await requireAdmin()

  const rawBarbers = await prisma.barber.findMany({
    orderBy: { name: "asc" }
  })

  const barbers: BarberColumn[] = rawBarbers.map(b => ({
    id: b.id,
    name: b.name,
    specialties: b.specialties,
    active: b.active,
  }))

  return (
    <div className="p-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Barberos</h1>
          <p className="mt-2 text-zinc-400">
            Administra tu equipo de trabajo y sus disponibilidades.
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Nuevo Barbero
        </Button>
      </div>

      <DataTable columns={columns} data={barbers} />
    </div>
  )
}
