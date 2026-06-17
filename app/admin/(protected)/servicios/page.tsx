export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCOP } from "@/lib/utils";
import { Clock } from "lucide-react";

async function getServices() {
  return prisma.service.findMany({ orderBy: { price: "asc" } });
}

export default async function AdminServiciosPage() {
  const services = await getServices();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Servicios</h1>
        <p className="text-zinc-400">{services.length} servicios registrados</p>
      </div>

      <Card className="border-zinc-800 bg-zinc-900">
        <CardHeader>
          <CardTitle className="text-white">Catálogo de servicios</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-white">{service.name}</span>
                    {!service.active && (
                      <Badge variant="destructive" className="text-xs">
                        Inactivo
                      </Badge>
                    )}
                  </div>
                  {service.description && (
                    <p className="text-sm text-zinc-400">{service.description}</p>
                  )}
                  <div className="mt-1 flex items-center gap-1 text-xs text-zinc-500">
                    <Clock className="h-3 w-3" />
                    {service.duration} minutos
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-amber-400">{formatCOP(service.price)}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
