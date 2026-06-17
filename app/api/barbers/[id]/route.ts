import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const barber = await prisma.barber.findUnique({
    where: { id },
  });

  if (!barber) {
    return NextResponse.json({ error: "Barbero no encontrado" }, { status: 404 });
  }

  return NextResponse.json({ barber });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    const data = await request.json();

    const barber = await prisma.barber.update({
      where: { id },
      data,
    });

    return NextResponse.json({ barber });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    
    // Soft delete is better for foreign keys
    const barber = await prisma.barber.update({
      where: { id },
      data: { active: false },
    });

    return NextResponse.json({ barber });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}
