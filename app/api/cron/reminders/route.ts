import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendReminderEmail } from "@/lib/email";

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const now = new Date();
  const in24h = new Date(now.getTime() + 24 * 60 * 60_000);
  const in2h = new Date(now.getTime() + 2 * 60 * 60_000);

  const bookings24h = await prisma.booking.findMany({
    where: {
      status: "CONFIRMED",
      reminder24Sent: false,
      startsAt: { gte: now, lte: in24h },
    },
    include: { user: true, barber: true, service: true },
  });

  const bookings2h = await prisma.booking.findMany({
    where: {
      status: "CONFIRMED",
      reminder2Sent: false,
      startsAt: { gte: now, lte: in2h },
    },
    include: { user: true, barber: true, service: true },
  });

  for (const booking of bookings24h) {
    await sendReminderEmail(booking, "24 horas antes");
    await prisma.booking.update({
      where: { id: booking.id },
      data: { reminder24Sent: true },
    });
  }

  for (const booking of bookings2h) {
    await sendReminderEmail(booking, "2 horas antes");
    await prisma.booking.update({
      where: { id: booking.id },
      data: { reminder2Sent: true },
    });
  }

  return NextResponse.json({
    sent24h: bookings24h.length,
    sent2h: bookings2h.length,
  });
}