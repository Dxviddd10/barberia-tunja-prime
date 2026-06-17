import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendBookingReminderEmail } from "@/lib/email";

export async function GET(request: NextRequest) {
  // Validate cron secret
  const authHeader = request.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const now = new Date();

  // 24-hour window: bookings starting between 23h and 25h from now
  const window24Start = new Date(now.getTime() + 23 * 60 * 60 * 1000);
  const window24End = new Date(now.getTime() + 25 * 60 * 60 * 1000);

  // 2-hour window: bookings starting between 1.75h and 2.25h from now
  const window2Start = new Date(now.getTime() + 1.75 * 60 * 60 * 1000);
  const window2End = new Date(now.getTime() + 2.25 * 60 * 60 * 1000);

  const [bookings24h, bookings2h] = await Promise.all([
    prisma.booking.findMany({
      where: {
        startAt: { gte: window24Start, lte: window24End },
        status: "CONFIRMED",
      },
      include: {
        barber: { select: { name: true } },
        service: { select: { name: true } },
      },
    }),
    prisma.booking.findMany({
      where: {
        startAt: { gte: window2Start, lte: window2End },
        status: "CONFIRMED",
      },
      include: {
        barber: { select: { name: true } },
        service: { select: { name: true } },
      },
    }),
  ]);

  const results = {
    sent24h: 0,
    sent2h: 0,
    errors: 0,
  };

  // Send 24h reminders
  for (const booking of bookings24h) {
    try {
      await sendBookingReminderEmail(
        {
          clientName: booking.clientName,
          clientEmail: booking.clientEmail,
          barberName: booking.barber.name,
          serviceName: booking.service.name,
          startAt: booking.startAt,
          bookingId: booking.id,
        },
        24
      );
      results.sent24h++;
    } catch {
      results.errors++;
    }
  }

  // Send 2h reminders
  for (const booking of bookings2h) {
    try {
      await sendBookingReminderEmail(
        {
          clientName: booking.clientName,
          clientEmail: booking.clientEmail,
          barberName: booking.barber.name,
          serviceName: booking.service.name,
          startAt: booking.startAt,
          bookingId: booking.id,
        },
        2
      );
      results.sent2h++;
    } catch {
      results.errors++;
    }
  }

  return NextResponse.json({ ok: true, ...results });
}
