import { getIronSession, IronSessionData } from "iron-session";
import { cookies } from "next/headers";

declare module "iron-session" {
  interface IronSessionData {
    admin?: {
      isLoggedIn: boolean;
      email: string;
    };
  }
}

export const SESSION_OPTIONS = {
  password: process.env.SESSION_SECRET as string,
  cookieName: "barberia-admin-session",
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "lax" as const,
    maxAge: 60 * 60 * 8, // 8 hours
  },
};

export async function getAdminSession() {
  const session = await getIronSession<IronSessionData>(
    await cookies(),
    SESSION_OPTIONS
  );
  return session;
}

export async function requireAdminSession() {
  const session = await getAdminSession();
  if (!session.admin?.isLoggedIn) {
    throw new Error("Unauthorized");
  }
  return session.admin;
}
