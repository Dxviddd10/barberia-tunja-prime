import { Suspense } from "react";
import LoginClient from "./login-client";

export default function AdminLoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginClient />
    </Suspense>
  );
}
