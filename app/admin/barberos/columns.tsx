"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Pencil, Trash } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export type BarberColumn = {
  id: string
  name: string
  specialties: string[]
  active: boolean
}

export const columns: ColumnDef<BarberColumn>[] = [
  {
    accessorKey: "name",
    header: "Nombre del Barbero",
    cell: ({ row }) => <span className="font-medium">{row.getValue("name")}</span>
  },
  {
    accessorKey: "specialties",
    header: "Especialidades",
    cell: ({ row }) => {
      const specs = row.getValue("specialties") as string[]
      return (
        <div className="flex gap-1 flex-wrap">
          {specs.slice(0, 3).map((s, i) => (
            <Badge key={i} variant="outline" className="text-[10px]">{s}</Badge>
          ))}
          {specs.length > 3 && <span className="text-xs text-zinc-500">+{specs.length - 3}</span>}
        </div>
      )
    }
  },
  {
    accessorKey: "active",
    header: "Estado",
    cell: ({ row }) => {
      const active = row.getValue("active") as boolean
      return (
        <Badge variant={active ? "success" : "secondary"}>
          {active ? "Activo" : "Inactivo"}
        </Badge>
      )
    }
  },
  {
    id: "actions",
    cell: ({ row }) => {
      return (
        <div className="flex justify-end gap-2">
          <Button variant="outline" size="icon" className="h-8 w-8 p-0" title="Editar">
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="h-8 w-8 p-0 border-red-900 text-red-500 hover:bg-red-950" title="Eliminar">
            <Trash className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  }
]
