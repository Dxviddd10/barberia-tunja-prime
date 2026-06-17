import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <a
      aria-label="Reservar por WhatsApp"
      href="https://wa.me/573001112233?text=Hola,%20quiero%20reservar%20una%20cita"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-black/30 transition hover:bg-emerald-400"
    >
      <MessageCircle aria-hidden className="h-6 w-6" />
    </a>
  );
}