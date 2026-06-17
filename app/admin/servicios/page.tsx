import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth"
import { DataTable } from "@/components/ui/data-table"
import { columns, type ServiceColumn } from "./columns"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function ServicesAdminPage() {
  await requireAdmin()

  const rawServices = await prisma.service.findMany({
    orderBy: { name: "asc" }
  })

  const services: ServiceColumn[] = rawServices.map(s => ({
    id: s.id,
    name: s.name,
    price: s.priceCents,
    durationMin: s.durationMin,
    active: s.active,
  }))

  return (
    <div className="p-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Servicios</h1>
          <p className="mt-2 text-zinc-400">
            Gestiona los servicios, precios y duración que ofreces.
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Nuevo Servicio
        </Button>
      </div>

      <DataTable columns={columns} data={services} />
    </div>
  )
}
