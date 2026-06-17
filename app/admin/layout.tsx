"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  CalendarClock, 
  LayoutDashboard, 
  LogOut, 
  Scissors, 
  Users 
} from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/reservas", label: "Reservas", icon: CalendarClock },
  { href: "/admin/servicios", label: "Servicios", icon: Scissors },
  { href: "/admin/barberos", label: "Barberos", icon: Users },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-50">
      <aside className="w-64 border-r border-zinc-800 bg-zinc-900/50 p-6 flex-col hidden md:flex">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-400 text-zinc-950">
            <Scissors className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-tight">Admin Prime</span>
        </div>

        <nav className="flex-1 space-y-2">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive =
              pathname === link.href ||
              (link.href !== "/admin" && pathname.startsWith(link.href));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-amber-400/10 text-amber-400"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-50"
                }`}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="pt-6 border-t border-zinc-800">
          <Button
            variant="outline"
            className="w-full justify-start text-zinc-400 hover:text-zinc-50 border-zinc-700 bg-transparent"
            onClick={handleLogout}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Cerrar Sesión
          </Button>
        </div>
      </aside>

      <main className="flex-1 overflow-x-hidden">
        {/* Mobile Nav */}
        <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/50 p-4 md:hidden">
          <div className="flex items-center gap-2">
            <Scissors className="h-5 w-5 text-amber-400" />
            <span className="font-bold">Admin Prime</span>
          </div>
          <Button variant="outline" onClick={handleLogout} className="border-zinc-700 bg-transparent text-zinc-400 h-8 text-xs px-3">
            Salir
          </Button>
        </div>
        
        {/* Mobile Navigation Links */}
        <nav className="flex overflow-x-auto border-b border-zinc-800 bg-zinc-900/50 p-2 md:hidden hide-scrollbar">
          {links.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/admin" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-amber-400/10 text-amber-400"
                    : "text-zinc-400"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="h-[calc(100vh-113px)] md:h-screen overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
