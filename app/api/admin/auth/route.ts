import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";

const loginSchema = z.object({
  password: z.string().min(1),
});

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Contraseña requerida" }, { status: 400 });
  }

  const { password } = parsed.data;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword || password !== adminPassword) {
    // Constant-time comparison would be ideal here but password is server-side env var
    return NextResponse.json({ error: "Contraseña incorrecta" }, { status: 401 });
  }

  const session = await getAdminSession();
  session.admin = {
    isLoggedIn: true,
    email: process.env.ADMIN_EMAIL ?? "admin@barberia.com",
  };
  await session.save();

  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  const session = await getAdminSession();
  session.destroy();
  return NextResponse.json({ ok: true });
}
