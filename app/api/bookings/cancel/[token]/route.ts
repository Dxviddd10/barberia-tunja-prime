import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * POST /api/bookings/cancel/[token]
 *
 * El token es el booking ID (o los primeros 8 chars como token público).
 * Cancela la reserva si está en estado PENDING o CONFIRMED.
 */
export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;

  if (!token || token.length < 8) {
    return NextResponse.json({ error: "Token inválido" }, { status: 400 });
  }

  try {
    // Buscar por ID exacto o por los primeros chars del ID
    const booking = await prisma.booking.findFirst({
      where: {
        OR: [
          { id: token },
          { id: { startsWith: token } },
        ],
      },
      select: { id: true, status: true, startAt: true },
    });

    if (!booking) {
      return NextResponse.json(
        { error: "No se encontró ninguna reserva con ese enlace." },
        { status: 404 }
      );
    }

    if (booking.status === "CANCELLED") {
      return NextResponse.json(
        { error: "Esta cita ya fue cancelada anteriormente." },
        { status: 409 }
      );
    }

    if (booking.status === "COMPLETED" || booking.status === "NO_SHOW") {
      return NextResponse.json(
        { error: "No es posible cancelar una cita ya completada." },
        { status: 409 }
      );
    }

    // Cancelar
    await prisma.booking.update({
      where: { id: booking.id },
      data: { status: "CANCELLED" },
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Error al procesar la cancelación." },
      { status: 500 }
    );
  }
}
