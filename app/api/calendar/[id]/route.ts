import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateICS } from "@/lib/calendar";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const booking = await prisma.booking.findUnique({
      where: { id },
      include: { service: true, barber: true },
    });

    if (!booking) {
      return NextResponse.json({ error: "Reserva no encontrada" }, { status: 404 });
    }

    const icsContent = generateICS({
      id: booking.id,
      summary: `Cita en Barbería Tunja Prime: ${booking.service.name}`,
      description: `Cita con ${booking.barber.name} para ${booking.service.name}.`,
      location: "Barbería Tunja Prime, Centro Histórico, Tunja, Boyacá",
      startsAt: booking.startsAt,
      endsAt: booking.endsAt,
    });

    return new NextResponse(icsContent, {
      headers: {
        "Content-Type": "text/calendar; charset=utf-8",
        "Content-Disposition": `attachment; filename="cita-${booking.id}.ics"`,
      },
    });
  } catch (error) {
    console.error("Error generating ICS:", error);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
