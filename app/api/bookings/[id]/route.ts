import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const patchSchema = z.object({
  status: z.enum(["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED", "NO_SHOW"]).optional(),
  startsAt: z.string().datetime().optional(),
  notes: z.string().optional(),
});

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const booking = await prisma.booking.findUnique({
    where: { id },
    include: { user: true, barber: true, service: true },
  });

  if (!booking) {
    return NextResponse.json({ error: "Reserva no encontrada" }, { status: 404 });
  }

  return NextResponse.json({ booking });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const payload = patchSchema.parse(await request.json());
  const current = await prisma.booking.findUniqueOrThrow({
    where: { id },
    include: { service: true },
  });

  let startsAt = current.startsAt;
  let endsAt = current.endsAt;

  if (payload.startsAt) {
    startsAt = new Date(payload.startsAt);
    endsAt = new Date(startsAt.getTime() + current.service.durationMin * 60_000);

    const conflict = await prisma.booking.findFirst({
      where: {
        id: { not: id },
        barberId: current.barberId,
        status: { in: ["PENDING", "CONFIRMED"] },
        startsAt: { lt: endsAt },
        endsAt: { gt: startsAt },
      },
    });

    if (conflict) {
      return NextResponse.json(
        { error: "El nuevo horario no esta disponible" },
        { status: 409 }
      );
    }
  }

  const booking = await prisma.booking.update({
    where: { id },
    data: {
      status: payload.status,
      startsAt,
      endsAt,
      customerNotes: payload.notes,
    },
    include: { user: true, barber: true, service: true },
  });

  return NextResponse.json({ booking });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const booking = await prisma.booking.update({
    where: { id },
    data: { status: "CANCELLED" },
  });

  return NextResponse.json({ booking });
}
