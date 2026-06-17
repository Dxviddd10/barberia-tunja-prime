import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const scheduleSchema = z.object({
  barberId: z.string().min(1),
  weekday: z.number().int().min(0).max(6),
  startTime: z.string().regex(/^\d{2}:\d{2}$/),
  endTime: z.string().regex(/^\d{2}:\d{2}$/),
});

export async function GET(request: Request) {
  try {
    const { requireAdmin } = await import("@/lib/auth");
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const barberId = searchParams.get("barberId") ?? undefined;
  const schedules = await prisma.barberSchedule.findMany({
    where: { barberId },
    include: { barber: true },
    orderBy: [{ weekday: "asc" }, { startTime: "asc" }],
  });

  return NextResponse.json({ schedules });
}

export async function POST(request: Request) {
  try {
    const { requireAdmin } = await import("@/lib/auth");
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const payload = scheduleSchema.parse(await request.json());
  
  try {
    const schedule = await prisma.barberSchedule.create({ data: payload });
    return NextResponse.json({ schedule }, { status: 201 });
  } catch (error: any) {
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: "Este barbero ya tiene un horario para ese día." },
        { status: 409 }
      );
    }
    throw error;
  }
}