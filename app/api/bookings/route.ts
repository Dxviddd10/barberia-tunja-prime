import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { addMinutes } from "@/lib/utils";
import { sendBookingConfirmationEmail } from "@/lib/email";

const createBookingSchema = z.object({
  serviceId: z.string().min(1),
  barberId: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  slot: z.string().regex(/^\d{2}:\d{2}$/),
  clientName: z.string().min(2),
  clientEmail: z.string().email(),
  clientPhone: z.string().min(7),
  notes: z.string().optional(),
});

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Cuerpo JSON inválido" }, { status: 400 });
  }

  const parsed = createBookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Datos inválidos", details: parsed.error.flatten() },
      { status: 422 }
    );
  }

  const { serviceId, barberId, date, slot, clientName, clientEmail, clientPhone, notes } =
    parsed.data;

  try {
    // Get service to know duration
    const service = await prisma.service.findUnique({
      where: { id: serviceId },
      select: { duration: true, name: true },
    });
    if (!service) {
      return NextResponse.json({ error: "Servicio no encontrado" }, { status: 404 });
    }

    const barber = await prisma.barber.findUnique({
      where: { id: barberId },
      select: { name: true, active: true },
    });
    if (!barber || !barber.active) {
      return NextResponse.json({ error: "Barbero no disponible" }, { status: 404 });
    }

    const [hours, minutes] = slot.split(":").map(Number);
    const startAt = new Date(`${date}T00:00:00.000Z`);
    startAt.setUTCHours(hours, minutes, 0, 0);
    const endAt = addMinutes(startAt, service.duration);

    // Atomic double-booking check + create using a transaction
    const booking = await prisma.$transaction(async (tx) => {
      // Re-check for conflicts inside the transaction
      const conflict = await tx.booking.findFirst({
        where: {
          barberId,
          status: { notIn: ["CANCELLED"] },
          AND: [{ startAt: { lt: endAt } }, { endAt: { gt: startAt } }],
        },
      });

      if (conflict) {
        throw new Error("SLOT_TAKEN");
      }

      return tx.booking.create({
        data: {
          barberId,
          serviceId,
          startAt,
          endAt,
          clientName,
          clientEmail,
          clientPhone,
          notes,
          status: "CONFIRMED",
        },
      });
    });

    // Send confirmation email (non-blocking)
    sendBookingConfirmationEmail({
      clientName,
      clientEmail,
      barberName: barber.name,
      serviceName: service.name,
      startAt,
      bookingId: booking.id,
    }).catch(console.error);

    return NextResponse.json({ booking: { id: booking.id } }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "SLOT_TAKEN") {
      return NextResponse.json(
        { error: "Este horario ya no está disponible. Por favor elige otro." },
        { status: 409 }
      );
    }
    console.error("Booking error:", error);
    return NextResponse.json({ error: "Error al crear la reserva" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const barberId = searchParams.get("barberId");
  const date = searchParams.get("date");

  const where: Record<string, unknown> = { status: { notIn: ["CANCELLED"] } };
  if (barberId) where.barberId = barberId;
  if (date) {
    const dayStart = new Date(date + "T00:00:00.000Z");
    const dayEnd = new Date(date + "T23:59:59.999Z");
    where.startAt = { gte: dayStart, lte: dayEnd };
  }

  const bookings = await prisma.booking.findMany({
    where,
    include: {
      service: { select: { name: true, duration: true } },
      barber: { select: { name: true } },
    },
    orderBy: { startAt: "asc" },
  });

  return NextResponse.json(bookings);
}
