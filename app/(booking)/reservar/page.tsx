import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import BookingClient from "./booking-client";

export default function ReservarPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-amber-400" />
        </div>
      }
    >
      <BookingClient />
    </Suspense>
  );
}
