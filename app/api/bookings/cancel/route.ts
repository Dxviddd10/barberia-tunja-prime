import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const { token } = await request.json();

    if (!token) {
      return NextResponse.json({ error: "Token requerido" }, { status: 400 });
    }

    const booking = await prisma.booking.findUnique({
      where: { cancelToken: token },
    });

    if (!booking) {
      return NextResponse.json(
        { error: "Enlace de cancelación inválido o expirado" },
        { status: 404 }
      );
    }

    if (booking.status === "CANCELLED") {
      return NextResponse.json(
        { error: "La cita ya fue cancelada" },
        { status: 400 }
      );
    }

    // Cancelar la cita
    await prisma.booking.update({
      where: { id: booking.id },
      data: { status: "CANCELLED" },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Cancelation error:", error);
    return NextResponse.json(
      { error: "Error al cancelar la cita" },
      { status: 500 }
    );
  }
}
