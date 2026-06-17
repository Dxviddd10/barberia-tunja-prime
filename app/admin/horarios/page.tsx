import { requireAdmin } from "@/lib/auth"

export const dynamic = "force-dynamic"

export default async function HorariosAdminPage() {
  await requireAdmin()

  return (
    <div className="p-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Horarios</h1>
          <p className="mt-2 text-zinc-400">
            Gestiona los horarios disponibles para reservas.
          </p>
        </div>
      </div>
      <div className="rounded-md border border-zinc-800 bg-zinc-900 p-8 text-center text-zinc-400">
        Próximamente: Interfaz de gestión de horarios usando el ScheduleForm.
      </div>
    </div>
  )
}
