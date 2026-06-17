/**
 * Generador de archivos .ics (iCalendar) para agregar citas al calendario.
 * Compatible con Google Calendar, Apple Calendar y Outlook.
 */
export interface ICSParams {
  id: string;
  summary: string;
  description: string;
  location: string;
  startsAt: Date;
  endsAt: Date;
}

/**
 * Formatea una fecha al formato UTC requerido por iCalendar: YYYYMMDDTHHmmssZ
 */
function formatICSDate(date: Date): string {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

/**
 * Escapa caracteres especiales para el formato iCalendar.
 */
function escapeICS(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

/**
 * Genera el contenido del archivo .ics para una cita.
 */
export function generateICS(params: ICSParams): string {
  const now = formatICSDate(new Date());
  const start = formatICSDate(params.startsAt);
  const end = formatICSDate(params.endsAt);

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Barbería Tunja Prime//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:booking-${params.id}@barberiatunjaprime.com`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeICS(params.summary)}`,
    `DESCRIPTION:${escapeICS(params.description)}`,
    `LOCATION:${escapeICS(params.location)}`,
    "STATUS:CONFIRMED",
    "TRANSP:OPAQUE",
    "BEGIN:VALARM",
    "TRIGGER:-PT1H",
    "ACTION:DISPLAY",
    "DESCRIPTION:Recordatorio de cita — Barbería Tunja Prime",
    "END:VALARM",
    "BEGIN:VALARM",
    "TRIGGER:-PT30M",
    "ACTION:DISPLAY",
    "DESCRIPTION:Tu cita es en 30 minutos",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  // iCalendar requiere CRLF (\r\n) como salto de línea
  return lines.join("\r\n");
}
