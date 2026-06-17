# Barberia Premium Tunja

Aplicacion web Next.js 15 para una barberia premium en Tunja, Colombia.

## Inicio

```bash
npm install
cp .env.example .env
npx prisma migrate dev
npm run prisma:seed
npm run dev
```

## Incluye

- Landing mobile first orientada a conversion.
- Flujo de reserva en 3 pasos.
- API de disponibilidad con prevencion de doble reserva.
- Prisma schema para usuarios, barberos, servicios, horarios, bloqueos y reservas.
- Envio de emails con Resend.
- Endpoint cron para recordatorios 24h y 2h.
- Base para dashboard administrativo.