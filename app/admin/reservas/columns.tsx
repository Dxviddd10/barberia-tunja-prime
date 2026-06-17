"use client"

import { ColumnDef } from "@tanstack/react-table"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { Badge } from "@/components/ui/badge"

export type BookingColumn = {
  id: string
  clientName: string
  clientEmail: string
  serviceName: string
  barberName: string
  startsAt: Date
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED" | "NO_SHOW"
}

export const columns: ColumnDef<BookingColumn>[] = [
  {
    accessorKey: "clientName",
    header: "Cliente",
    cell: ({ row }) => {
      return (
        <div>
          <p className="font-medium">{row.original.clientName}</p>
          <p className="text-xs text-zinc-500">{row.original.clientEmail}</p>
        </div>
      )
    }
  },
  {
    accessorKey: "serviceName",
    header: "Servicio",
  },
  {
    accessorKey: "barberName",
    header: "Barbero",
  },
  {
    accessorKey: "startsAt",
    header: "Fecha y Hora",
    cell: ({ row }) => {
      const date = row.getValue("startsAt") as Date
      return (
        <span className="capitalize">
          {format(date, "PPP p", { locale: es })}
        </span>
      )
    }
  },
  {
    accessorKey: "status",
    header: "Estado",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      
      let variant: "default" | "secondary" | "destructive" | "outline" | "success" = "default"
      let label = status

      switch(status) {
        case "CONFIRMED":
          variant = "success"
          label = "Confirmada"
          break
        case "PENDING":
          variant = "outline"
          label = "Pendiente"
          break
        case "CANCELLED":
          variant = "destructive"
          label = "Cancelada"
          break
        case "COMPLETED":
          variant = "secondary"
          label = "Completada"
          break
        case "NO_SHOW":
          variant = "destructive"
          label = "No asistió"
          break
      }

      return <Badge variant={variant}>{label}</Badge>
    }
  },
]
