import { NextRequest, NextResponse } from "next/server";
import { getAvailableSlots } from "@/lib/availability";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const barberId = searchParams.get("barberId");
  const serviceId = searchParams.get("serviceId");
  const date = searchParams.get("date");

  if (!barberId || !serviceId || !date) {
    return NextResponse.json(
      { error: "Parámetros requeridos: barberId, serviceId, date" },
      { status: 400 }
    );
  }

  // Validate date format YYYY-MM-DD
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: "Formato de fecha inválido. Usa YYYY-MM-DD" }, { status: 400 });
  }

  try {
    const slots = await getAvailableSlots({ barberId, serviceId, date });
    return NextResponse.json({ slots });
  } catch {
    return NextResponse.json({ error: "Error al calcular disponibilidad" }, { status: 500 });
  }
}
