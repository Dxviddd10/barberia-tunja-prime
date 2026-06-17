import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface BookingEmailData {
  clientName: string;
  clientEmail: string;
  barberName: string;
  serviceName: string;
  startAt: Date;
  bookingId: string;
}

export async function sendBookingConfirmationEmail(data: BookingEmailData) {
  const { clientName, clientEmail, barberName, serviceName, startAt, bookingId } = data;

  const dateStr = new Intl.DateTimeFormat("es-CO", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Bogota",
  }).format(startAt);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL ?? "Barbería Tunja Prime <reservas@resend.dev>",
    to: clientEmail,
    subject: `✅ Reserva confirmada — ${serviceName}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
        <h1 style="color: #18181b; font-size: 24px;">¡Reserva confirmada!</h1>
        <p>Hola <strong>${clientName}</strong>, tu cita ha sido agendada con éxito.</p>
        <div style="background: #f4f4f5; border-radius: 8px; padding: 20px; margin: 24px 0;">
          <p><strong>Barbero:</strong> ${barberName}</p>
          <p><strong>Servicio:</strong> ${serviceName}</p>
          <p><strong>Fecha y hora:</strong> ${dateStr}</p>
          <p><strong>Código:</strong> ${bookingId.slice(0, 8).toUpperCase()}</p>
        </div>
        <p style="color: #71717a; font-size: 14px;">
          Si necesitas cancelar o modificar tu cita, contáctanos con al menos 2 horas de anticipación.
        </p>
        <hr style="border: none; border-top: 1px solid #e4e4e7; margin: 24px 0;" />
        <p style="color: #a1a1aa; font-size: 12px;">
          Barbería Tunja Prime · Tunja, Boyacá, Colombia<br/>
          <a href="${siteUrl}" style="color: #a1a1aa;">${siteUrl}</a>
        </p>
      </div>
    `,
  });
}

export async function sendBookingReminderEmail(data: BookingEmailData, hoursAhead: 24 | 2) {
  const { clientName, clientEmail, barberName, serviceName, startAt } = data;

  const dateStr = new Intl.DateTimeFormat("es-CO", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Bogota",
  }).format(startAt);

  const subject =
    hoursAhead === 24
      ? `⏰ Recordatorio — Tu cita es mañana`
      : `⏰ Recordatorio — Tu cita es en 2 horas`;

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL ?? "Barbería Tunja Prime <reservas@resend.dev>",
    to: clientEmail,
    subject,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
        <h1 style="color: #18181b; font-size: 24px;">Recordatorio de cita</h1>
        <p>Hola <strong>${clientName}</strong>, te recordamos tu próxima cita.</p>
        <div style="background: #f4f4f5; border-radius: 8px; padding: 20px; margin: 24px 0;">
          <p><strong>Barbero:</strong> ${barberName}</p>
          <p><strong>Servicio:</strong> ${serviceName}</p>
          <p><strong>Fecha y hora:</strong> ${dateStr}</p>
        </div>
        <p style="color: #71717a; font-size: 14px;">¡Te esperamos!</p>
      </div>
    `,
  });
}
