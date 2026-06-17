import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const barbers = await prisma.barber.findMany({
      where: { active: true },
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        bio: true,
        imageUrl: true,
      },
    });
    return NextResponse.json(barbers);
  } catch {
    return NextResponse.json({ error: "Error al cargar barberos" }, { status: 500 });
  }
}
