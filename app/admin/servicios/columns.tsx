"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Pencil, Trash } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export type ServiceColumn = {
  id: string
  name: string
  price: number
  durationMin: number
  active: boolean
}

export const columns: ColumnDef<ServiceColumn>[] = [
  {
    accessorKey: "name",
    header: "Nombre del Servicio",
    cell: ({ row }) => <span className="font-medium">{row.getValue("name")}</span>
  },
  {
    accessorKey: "price",
    header: "Precio",
    cell: ({ row }) => {
      const price = row.getValue("price") as number
      const formatted = new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        minimumFractionDigits: 0,
      }).format(price)
      return formatted
    }
  },
  {
    accessorKey: "durationMin",
    header: "Duración",
    cell: ({ row }) => `${row.getValue("durationMin")} min`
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
