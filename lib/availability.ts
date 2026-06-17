import { prisma } from "@/lib/prisma";
import { generateTimeSlots, addMinutes } from "@/lib/utils";

export async function getAvailableSlots({
  barberId,
  serviceId,
  date,
}: {
  barberId: string;
  serviceId: string;
  date: string; // "YYYY-MM-DD"
}) {
  const targetDate = new Date(date + "T00:00:00.000Z");
  const dayOfWeek = targetDate.getUTCDay();

  // Get the service duration
  const service = await prisma.service.findUnique({
    where: { id: serviceId },
    select: { duration: true },
  });

  if (!service) return [];

  // Get the barber's schedule for this day
  const schedule = await prisma.schedule.findUnique({
    where: { barberId_dayOfWeek: { barberId, dayOfWeek } },
  });

  if (!schedule || !schedule.active) return [];

  // Generate all possible time slots
  const allSlots = generateTimeSlots(
    schedule.startTime,
    schedule.endTime,
    service.duration
  );

  // Get existing bookings for this barber on this date
  const dayStart = new Date(date + "T00:00:00.000Z");
  const dayEnd = new Date(date + "T23:59:59.999Z");

  const existingBookings = await prisma.booking.findMany({
    where: {
      barberId,
      startAt: { gte: dayStart, lte: dayEnd },
      status: { notIn: ["CANCELLED"] },
    },
    select: { startAt: true, endAt: true },
  });

  // Get blocks for this barber on this date
  const blocks = await prisma.block.findMany({
    where: {
      barberId,
      startAt: { lte: dayEnd },
      endAt: { gte: dayStart },
    },
    select: { startAt: true, endAt: true },
  });

  // Filter out occupied slots
  const availableSlots = allSlots.filter((slot) => {
    const [hours, minutes] = slot.split(":").map(Number);
    const slotStart = new Date(date + "T00:00:00.000Z");
    slotStart.setUTCHours(hours, minutes, 0, 0);
    const slotEnd = addMinutes(slotStart, service.duration);

    // Check against bookings
    const hasBookingConflict = existingBookings.some((booking) => {
      return slotStart < booking.endAt && slotEnd > booking.startAt;
    });

    // Check against blocks
    const hasBlockConflict = blocks.some((block) => {
      return slotStart < block.endAt && slotEnd > block.startAt;
    });

    return !hasBookingConflict && !hasBlockConflict;
  });

  return availableSlots;
}
