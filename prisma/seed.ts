import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create services
  const corte = await prisma.service.upsert({
    where: { id: "service-corte" },
    update: {},
    create: {
      id: "service-corte",
      name: "Corte Clásico",
      description: "Corte de cabello personalizado con acabado perfecto",
      duration: 30,
      price: 3500000, // $35.000 COP
      active: true,
    },
  });

  const corteBarba = await prisma.service.upsert({
    where: { id: "service-corte-barba" },
    update: {},
    create: {
      id: "service-corte-barba",
      name: "Corte + Barba",
      description: "Corte de cabello más perfilado y arreglo de barba",
      duration: 50,
      price: 5500000, // $55.000 COP
      active: true,
    },
  });

  const barba = await prisma.service.upsert({
    where: { id: "service-barba" },
    update: {},
    create: {
      id: "service-barba",
      name: "Barba Premium",
      description: "Perfilado, arreglo y tratamiento de barba con navaja",
      duration: 30,
      price: 3000000, // $30.000 COP
      active: true,
    },
  });

  // Create barbers
  const barber1 = await prisma.barber.upsert({
    where: { slug: "carlos-mendez" },
    update: {},
    create: {
      name: "Carlos Méndez",
      slug: "carlos-mendez",
      bio: "Barbero con 10 años de experiencia, especialista en fade y diseños",
      active: true,
    },
  });

  const barber2 = await prisma.barber.upsert({
    where: { slug: "andres-garcia" },
    update: {},
    create: {
      name: "Andrés García",
      slug: "andres-garcia",
      bio: "Experto en cortes clásicos y perfilado de barba",
      active: true,
    },
  });

  // Create schedules (Mon-Sat 9am-7pm)
  const workDays = [1, 2, 3, 4, 5, 6]; // Monday to Saturday

  for (const barber of [barber1, barber2]) {
    for (const day of workDays) {
      await prisma.schedule.upsert({
        where: { barberId_dayOfWeek: { barberId: barber.id, dayOfWeek: day } },
        update: {},
        create: {
          barberId: barber.id,
          dayOfWeek: day,
          startTime: "09:00",
          endTime: "19:00",
          active: true,
        },
      });
    }
  }

  console.log("Seed complete:", {
    services: [corte.name, corteBarba.name, barba.name],
    barbers: [barber1.name, barber2.name],
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
